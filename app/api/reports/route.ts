import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { randomUUID } from "crypto";
import { insertReport } from "../../lib/db";
import {
  calculateBaseCost,
  calculateBatchScenario,
  calculateCacheScenario,
  type CostEngineWorkload,
  type CacheScenarioInput,
  type PricingPeriod,
  type CostResult,
  type BatchScenarioResult,
  type CacheScenarioResult,
} from "../../lib/cost-engine";
import { type ProviderName } from "../../lib/pricing";

// Zod schema for a single workload input with strict validation (rejects unknown fields).
const workloadSchema = z.strictObject({
  provider: z.custom<ProviderName>().refine(
    (val): val is ProviderName =>
      ["OpenAI", "Anthropic", "Google Gemini", "Mistral", "DeepSeek", "Groq"].includes(val as string),
    "Invalid provider"
  ),
  model: z.string().trim().min(1, "Model ID is required"),
  monthlyRequests: z.number().finite().min(0, "Monthly requests must be >= 0"),
  avgInputTokens: z.number().finite().min(0, "Average input tokens must be >= 0"),
  avgOutputTokens: z.number().finite().min(0, "Average output tokens must be >= 0"),
  repeatedPrefixShare: z.number().finite().min(0).max(100, "Repeated prefix share must be 0-100%"),
  batchEligible: z.number().finite().min(0).max(100, "Batch eligible must be 0-100%"),
  taskType: z.enum(["Chat", "Classification/Extraction", "Summarization", "Code Generation", "RAG/Q&A", "Agentic/Multi-step"]),
  qualityRequirement: z.enum(["Must stay frontier", "Good enough is fine", "Cheapest that works"]),
  cacheReadTokensPerRequest: z.number().finite().min(0).optional(),
  cacheWriteTokensPerRequest: z.number().finite().min(0).optional(),
  retentionWindow: z.string().optional(),
  pricingPeriod: z.enum(["peak", "off-peak"]).optional(),
});

// Root schema for the array of workloads with strict validation.
const reportsSchema = z.strictObject({
  workloads: z.array(workloadSchema)
    .min(1, "At least one workload is required")
    .max(20, "At most 20 workloads are allowed"),
});

type WorkloadInput = z.infer<typeof workloadSchema>;
type ReportsInput = z.infer<typeof reportsSchema>;

// Helper to check if provider is a valid ProviderName.
function isValidProvider(val: unknown): val is ProviderName {
  return (
    typeof val === "string" &&
    ["OpenAI", "Anthropic", "Google Gemini", "Mistral", "DeepSeek", "Groq"].includes(val)
  );
}

// Helper to validate a workload and compute costs.
function validateAndCalculate(input: WorkloadInput): {
  valid: true;
  workload: CostEngineWorkload;
  baseResult: CostResult;
  batchResult: BatchScenarioResult | null;
  cacheResult: CacheScenarioResult | null;
} | { valid: false; error: string } {
  // Validate provider.
  if (!isValidProvider(input.provider)) {
    return { valid: false, error: "Invalid provider" };
  }

  // Build the cost engine workload.
  const engineWorkload: CostEngineWorkload = {
    provider: input.provider,
    model: input.model,
    monthlyRequests: input.monthlyRequests,
    avgInputTokens: input.avgInputTokens,
    avgOutputTokens: input.avgOutputTokens,
    repeatedPrefixShare: input.repeatedPrefixShare,
    batchEligible: input.batchEligible,
  };

  // Calculate base cost.
  const baseResult = calculateBaseCost(
    engineWorkload,
    input.pricingPeriod as PricingPeriod | undefined
  );
  if (baseResult.status !== "available") {
    return { valid: false, error: baseResult.reason || "Base cost calculation unavailable" };
  }

  // Calculate batch scenario only if batch eligible > 0.
  const batchResult =
    input.batchEligible > 0
      ? calculateBatchScenario(
          engineWorkload,
          input.pricingPeriod as PricingPeriod | undefined
        )
      : null;

  if (batchResult && batchResult.status !== "available") {
    return { valid: false, error: batchResult.reason || "Batch scenario unavailable" };
  }

  // Calculate cache scenario only if repeated prefix share > 0.
  const cacheInput: CacheScenarioInput = {
    cacheReadTokensPerRequest: input.cacheReadTokensPerRequest ?? 0,
    cacheWriteTokensPerRequest: input.cacheWriteTokensPerRequest ?? 0,
    cacheWriteRetentionWindow: input.retentionWindow,
  };

  const cacheResult =
    input.repeatedPrefixShare > 0
      ? calculateCacheScenario(
          engineWorkload,
          cacheInput,
          input.pricingPeriod as PricingPeriod | undefined
        )
      : null;

  if (cacheResult && cacheResult.status !== "available") {
    return { valid: false, error: cacheResult.reason || "Cache scenario unavailable" };
  }

  return {
    valid: true,
    workload: engineWorkload,
    baseResult,
    batchResult,
    cacheResult,
  };
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  let body: ReportsInput;

  // Parse JSON body; handle malformed JSON gracefully.
  try {
    const rawBody = await req.json();
    const parsed = reportsSchema.safeParse(rawBody);
    if (!parsed.success) {
      const issues = parsed.error.issues.map((issue) => ({
        path: issue.path.join("."),
        message: issue.message,
      }));
      return NextResponse.json(
        { errors: issues },
        { status: 400, headers: { "Cache-Control": "no-store, no-cache, must-revalidate" } }
      );
    }
    body = parsed.data;
  } catch (error) {
    if (error instanceof SyntaxError) {
      // Malformed JSON from client.
      return NextResponse.json(
        { error: "Invalid JSON request body" },
        { status: 400, headers: { "Cache-Control": "no-store, no-cache, must-revalidate" } }
      );
    }
    console.error("Unexpected error parsing request:", error);
    return NextResponse.json(
      { error: "Failed to process request" },
      { status: 500, headers: { "Cache-Control": "no-store, no-cache, must-revalidate" } }
    );
  }

  // Validate and calculate all workloads.
  const calculatedWorkloads = [];
  for (const input of body.workloads) {
    const result = validateAndCalculate(input);
    if (!result.valid) {
      return NextResponse.json(
        { error: result.error },
        { status: 400, headers: { "Cache-Control": "no-store, no-cache, must-revalidate" } }
      );
    }
    calculatedWorkloads.push({ input, result });
  }

  // Calculate aggregate totals matching dashboard semantics.
  let totalMonthlyBase = 0;
  let totalAnnualBase = 0;
  let totalBatchMonthlySavings = 0;
  let totalBatchAnnualSavings = 0;
  let totalCacheMonthlySavings = 0;
  let totalCacheAnnualSavings = 0;

  for (const { input, result } of calculatedWorkloads) {
    // Base totals: every workload.
    if (result.baseResult.status === "available" && result.baseResult.monthlyCost !== null && result.baseResult.annualCost !== null) {
      totalMonthlyBase += result.baseResult.monthlyCost;
      totalAnnualBase += result.baseResult.annualCost;
    }

    // Batch totals: only workloads with batchEligible > 0.
    if (input.batchEligible > 0 && result.batchResult) {
      if (result.batchResult.status === "available" && result.batchResult.monthlySavings !== null && result.batchResult.annualSavings !== null) {
        totalBatchMonthlySavings += result.batchResult.monthlySavings;
        totalBatchAnnualSavings += result.batchResult.annualSavings;
      }
    }

    // Cache totals: only workloads with repeatedPrefixShare > 0.
    if (input.repeatedPrefixShare > 0 && result.cacheResult) {
      if (result.cacheResult.status === "available" && result.cacheResult.monthlySavings !== null && result.cacheResult.annualSavings !== null) {
        totalCacheMonthlySavings += result.cacheResult.monthlySavings;
        totalCacheAnnualSavings += result.cacheResult.annualSavings;
      }
    }
  }

  // Build the report data structure with aggregate totals.
  const reportData = {
    generatedAt: new Date().toISOString(),
    aggregates: {
      totalMonthlyBase,
      totalAnnualBase,
      totalBatchMonthlySavings,
      totalBatchAnnualSavings,
      totalCacheMonthlySavings,
      totalCacheAnnualSavings,
    },
    workloads: calculatedWorkloads.map(({ input, result }) => ({
      provider: input.provider,
      model: input.model,
      monthlyRequests: input.monthlyRequests,
      avgInputTokens: input.avgInputTokens,
      avgOutputTokens: input.avgOutputTokens,
      repeatedPrefixShare: input.repeatedPrefixShare,
      batchEligible: input.batchEligible,
      taskType: input.taskType,
      qualityRequirement: input.qualityRequirement,
      cacheReadTokensPerRequest: input.cacheReadTokensPerRequest,
      cacheWriteTokensPerRequest: input.cacheWriteTokensPerRequest,
      retentionWindow: input.retentionWindow,
      pricingPeriod: input.pricingPeriod,
      base: {
        status: result.baseResult.status,
        monthlyCost: result.baseResult.monthlyCost,
        annualCost: result.baseResult.annualCost,
        reason: result.baseResult.reason,
      },
      batch: result.batchResult
        ? {
            status: result.batchResult.status,
            monthlySavings: result.batchResult.monthlySavings,
            annualSavings: result.batchResult.annualSavings,
            reason: result.batchResult.reason,
          }
        : null,
      cache: result.cacheResult
        ? {
            status: result.cacheResult.status,
            monthlySavings: result.cacheResult.monthlySavings,
            annualSavings: result.cacheResult.annualSavings,
            reason: result.cacheResult.reason,
          }
        : null,
    })),
  };

  // Generate a UUID for the report.
  const reportId = randomUUID();

  // Store the report.
  try {
    const snapshot = JSON.stringify(reportData);
    await insertReport(reportId, snapshot);
  } catch (error) {
    console.error("Database insert error:", error);
    return NextResponse.json(
      { error: "Failed to save report" },
      { status: 500, headers: { "Cache-Control": "no-store, no-cache, must-revalidate" } }
    );
  }

  // Return success with the report ID and URL.
  return NextResponse.json(
    {
      id: reportId,
      url: `/report/${reportId}`,
    },
    {
      status: 201,
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "no-store, no-cache, must-revalidate",
      },
    }
  );
}