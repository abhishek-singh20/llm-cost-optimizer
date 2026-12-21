/**
 * Part 4: Cost Calculation Engine
 *
 * Pure TypeScript calculations using verified pricing from pricing.ts.
 * Unverified or missing prices are unavailable, never treated as zero.
 */

import {
  getPricingForModel,
  type ProviderName,
  type PricingRecord,
} from "./pricing";

export type PricingPeriod = "peak" | "off-peak";

export type CostEngineWorkload = {
  provider: ProviderName;
  model: string;
  monthlyRequests: number;
  avgInputTokens: number;
  avgOutputTokens: number;
  repeatedPrefixShare: number;
  batchEligible: number;
};

export type CostResult = {
  status: "available" | "unavailable" | "invalid";
  monthlyCost: number | null;
  annualCost: number | null;
  reason?: string;
};

export type BatchScenarioResult = {
  status: "available" | "unavailable" | "invalid";
  baselineMonthlyCost: number | null;
  scenarioMonthlyCost: number | null;
  monthlySavings: number | null;
  annualSavings: number | null;
  reason?: string;
};

export type CacheScenarioInput = {
  cacheReadTokensPerRequest: number;
  cacheWriteTokensPerRequest: number;
  cacheWriteRetentionWindow?: string;
};

export type CacheScenarioResult = {
  status: "available" | "unavailable" | "invalid";
  baselineMonthlyCost: number | null;
  scenarioMonthlyCost: number | null;
  monthlySavings: number | null;
  annualSavings: number | null;
  reason?: string;
};

type UnitPrices = {
  input: number;
  output: number;
  cacheRead?: number;
};

const isFiniteNonNegative = (value: number): boolean =>
  Number.isFinite(value) && value >= 0;

const isPercentage = (value: number): boolean =>
  Number.isFinite(value) && value >= 0 && value <= 100;

function invalidCost(reason: string): CostResult {
  return {
    status: "invalid",
    monthlyCost: null,
    annualCost: null,
    reason,
  };
}

function unavailableCost(reason: string): CostResult {
  return {
    status: "unavailable",
    monthlyCost: null,
    annualCost: null,
    reason,
  };
}

function validateWorkload(workload: CostEngineWorkload): string | null {
  if (!workload.model.trim()) {
    return "A model ID is required.";
  }

  if (!isFiniteNonNegative(workload.monthlyRequests)) {
    return "Monthly requests must be a non-negative number.";
  }

  if (!isFiniteNonNegative(workload.avgInputTokens)) {
    return "Average input tokens must be a non-negative number.";
  }

  if (!isFiniteNonNegative(workload.avgOutputTokens)) {
    return "Average output tokens must be a non-negative number.";
  }

  if (!isPercentage(workload.repeatedPrefixShare)) {
    return "Repeated-prefix share must be between 0 and 100.";
  }

  if (!isPercentage(workload.batchEligible)) {
    return "Batch-eligible share must be between 0 and 100.";
  }

  return null;
}

function getUnitPrices(
  record: PricingRecord,
  pricingPeriod?: PricingPeriod
): UnitPrices | null {
  const pricing = record.pricing;

  if (pricing.variant === "standard") {
    if (
      record.metadata.pricingCoverage.standard !== "VERIFIED" ||
      pricing.inputPricePer1M === undefined ||
      pricing.outputPricePer1M === undefined
    ) {
      return null;
    }

    return {
      input: pricing.inputPricePer1M,
      output: pricing.outputPricePer1M,
      cacheRead:
        record.metadata.pricingCoverage.cacheRead === "VERIFIED"
          ? pricing.cacheReadPricePer1M
          : undefined,
    };
  }

  if (!pricingPeriod) {
    return null;
  }

  const input =
    pricingPeriod === "peak"
      ? pricing.peakInputPricePer1M
      : pricing.offPeakInputPricePer1M;

  const output =
    pricingPeriod === "peak"
      ? pricing.peakOutputPricePer1M
      : pricing.offPeakOutputPricePer1M;

  const cacheRead =
    pricingPeriod === "peak"
      ? pricing.cacheHitPeakPricePer1M
      : pricing.cacheHitOffPeakPricePer1M;

  if (
    record.metadata.pricingCoverage.standard !== "VERIFIED" ||
    input === undefined ||
    output === undefined
  ) {
    return null;
  }

  return {
    input,
    output,
    cacheRead:
      record.metadata.pricingCoverage.cacheRead === "VERIFIED"
        ? cacheRead
        : undefined,
  };
}

function calculateMonthlyCost(
  workload: CostEngineWorkload,
  prices: Pick<UnitPrices, "input" | "output">
): number {
  const inputCost =
    (workload.monthlyRequests * workload.avgInputTokens * prices.input) /
    1_000_000;

  const outputCost =
    (workload.monthlyRequests * workload.avgOutputTokens * prices.output) /
    1_000_000;

  return inputCost + outputCost;
}

function getRecord(
  workload: CostEngineWorkload
): PricingRecord | undefined {
  return getPricingForModel(workload.provider, workload.model);
}

export function calculateBaseCost(
  workload: CostEngineWorkload,
  pricingPeriod?: PricingPeriod
): CostResult {
  const validationError = validateWorkload(workload);

  if (validationError) {
    return invalidCost(validationError);
  }

  const record = getRecord(workload);

  if (!record || record.metadata.modelIdStatus !== "VERIFIED") {
    return unavailableCost("The model ID is missing or unverified.");
  }

  if (
    record.pricing.variant === "peak-off-peak" &&
    pricingPeriod !== "peak" &&
    pricingPeriod !== "off-peak"
  ) {
    return unavailableCost(
      "An explicit peak or off-peak pricing period is required for this model."
    );
  }

  const prices = getUnitPrices(record, pricingPeriod);

  if (!prices) {
    return unavailableCost("Verified standard input and output prices are unavailable.");
  }

  const monthlyCost = calculateMonthlyCost(workload, prices);

  return {
    status: "available",
    monthlyCost,
    annualCost: monthlyCost * 12,
  };
}

export function calculateBatchScenario(
  workload: CostEngineWorkload,
  pricingPeriod?: PricingPeriod
): BatchScenarioResult {
  const validationError = validateWorkload(workload);

  if (validationError) {
    return {
      status: "invalid",
      baselineMonthlyCost: null,
      scenarioMonthlyCost: null,
      monthlySavings: null,
      annualSavings: null,
      reason: validationError,
    };
  }

  const record = getRecord(workload);

  if (!record || record.metadata.modelIdStatus !== "VERIFIED") {
    return {
      status: "unavailable",
      baselineMonthlyCost: null,
      scenarioMonthlyCost: null,
      monthlySavings: null,
      annualSavings: null,
      reason: "The model ID is missing or unverified.",
    };
  }

  if (record.metadata.pricingCoverage.batch !== "VERIFIED") {
    return {
      status: "unavailable",
      baselineMonthlyCost: null,
      scenarioMonthlyCost: null,
      monthlySavings: null,
      annualSavings: null,
      reason: "Verified batch pricing is unavailable for this model.",
    };
  }

  if (
    record.pricing.variant === "peak-off-peak" &&
    pricingPeriod !== "peak" &&
    pricingPeriod !== "off-peak"
  ) {
    return {
      status: "unavailable",
      baselineMonthlyCost: null,
      scenarioMonthlyCost: null,
      monthlySavings: null,
      annualSavings: null,
      reason: "An explicit peak or off-peak pricing period is required for this model.",
    };
  }

  const standardPrices = getUnitPrices(record, pricingPeriod);
  const batchPrices = record.pricing.batch;

  if (
    !standardPrices ||
    !batchPrices ||
    batchPrices.inputPricePer1M === undefined ||
    batchPrices.outputPricePer1M === undefined
  ) {
    return {
      status: "unavailable",
      baselineMonthlyCost: null,
      scenarioMonthlyCost: null,
      monthlySavings: null,
      annualSavings: null,
      reason: "Verified standard and batch input/output prices are required.",
    };
  }

  const baselineMonthlyCost = calculateMonthlyCost(
    workload,
    standardPrices
  );

  const eligibleShare = workload.batchEligible / 100;
  const standardShare = 1 - eligibleShare;

  const scenarioInputPrice =
    standardPrices.input * standardShare +
    batchPrices.inputPricePer1M * eligibleShare;

  const scenarioOutputPrice =
    standardPrices.output * standardShare +
    batchPrices.outputPricePer1M * eligibleShare;

  const scenarioMonthlyCost = calculateMonthlyCost(workload, {
    input: scenarioInputPrice,
    output: scenarioOutputPrice,
  });

  const monthlySavings = baselineMonthlyCost - scenarioMonthlyCost;

  return {
    status: "available",
    baselineMonthlyCost,
    scenarioMonthlyCost,
    monthlySavings,
    annualSavings: monthlySavings * 12,
  };
}

export function calculateCacheScenario(
  workload: CostEngineWorkload,
  cacheInput: CacheScenarioInput,
  pricingPeriod?: PricingPeriod
): CacheScenarioResult {
  const validationError = validateWorkload(workload);

  if (validationError) {
    return {
      status: "invalid",
      baselineMonthlyCost: null,
      scenarioMonthlyCost: null,
      monthlySavings: null,
      annualSavings: null,
      reason: validationError,
    };
  }

  if (
    !isFiniteNonNegative(cacheInput.cacheReadTokensPerRequest) ||
    !isFiniteNonNegative(cacheInput.cacheWriteTokensPerRequest)
  ) {
    return {
      status: "invalid",
      baselineMonthlyCost: null,
      scenarioMonthlyCost: null,
      monthlySavings: null,
      annualSavings: null,
      reason: "Cache read and write tokens must be non-negative numbers.",
    };
  }

  const cachedTokens =
    cacheInput.cacheReadTokensPerRequest +
    cacheInput.cacheWriteTokensPerRequest;

  const repeatedPrefixTokens =
    (workload.avgInputTokens * workload.repeatedPrefixShare) / 100;

  if (cachedTokens > workload.avgInputTokens) {
    return {
      status: "invalid",
      baselineMonthlyCost: null,
      scenarioMonthlyCost: null,
      monthlySavings: null,
      annualSavings: null,
      reason: "Cache read and write tokens cannot exceed average input tokens.",
    };
  }

  if (cachedTokens > repeatedPrefixTokens) {
    return {
      status: "invalid",
      baselineMonthlyCost: null,
      scenarioMonthlyCost: null,
      monthlySavings: null,
      annualSavings: null,
      reason: "Cache read and write tokens cannot exceed the repeated-prefix token allowance.",
    };
  }

  const record = getRecord(workload);

  if (!record || record.metadata.modelIdStatus !== "VERIFIED") {
    return {
      status: "unavailable",
      baselineMonthlyCost: null,
      scenarioMonthlyCost: null,
      monthlySavings: null,
      annualSavings: null,
      reason: "The model ID is missing or unverified.",
    };
  }

  if (
    record.pricing.variant === "peak-off-peak" &&
    pricingPeriod !== "peak" &&
    pricingPeriod !== "off-peak"
  ) {
    return {
      status: "unavailable",
      baselineMonthlyCost: null,
      scenarioMonthlyCost: null,
      monthlySavings: null,
      annualSavings: null,
      reason: "An explicit peak or off-peak pricing period is required for this model.",
    };
  }

  const prices = getUnitPrices(record, pricingPeriod);

  if (!prices) {
    return {
      status: "unavailable",
      baselineMonthlyCost: null,
      scenarioMonthlyCost: null,
      monthlySavings: null,
      annualSavings: null,
      reason: "Verified standard input and output prices are unavailable.",
    };
  }

  if (
    cacheInput.cacheReadTokensPerRequest > 0 &&
    prices.cacheRead === undefined
  ) {
    return {
      status: "unavailable",
      baselineMonthlyCost: null,
      scenarioMonthlyCost: null,
      monthlySavings: null,
      annualSavings: null,
      reason: "Verified cache-read pricing is unavailable for this model.",
    };
  }

  let cacheWritePrice: number | undefined;

  if (cacheInput.cacheWriteTokensPerRequest > 0) {
    if (record.metadata.pricingCoverage.cacheWrite !== "VERIFIED") {
      return {
        status: "unavailable",
        baselineMonthlyCost: null,
        scenarioMonthlyCost: null,
        monthlySavings: null,
        annualSavings: null,
        reason: "Verified cache-write pricing is unavailable for this model.",
      };
    }

    if (!cacheInput.cacheWriteRetentionWindow) {
      return {
        status: "invalid",
        baselineMonthlyCost: null,
        scenarioMonthlyCost: null,
        monthlySavings: null,
        annualSavings: null,
        reason: "A cache-write retention window is required when cache-write tokens are used.",
      };
    }

    if (record.pricing.variant !== "standard" || !record.pricing.cacheWrite) {
      return {
        status: "unavailable",
        baselineMonthlyCost: null,
        scenarioMonthlyCost: null,
        monthlySavings: null,
        annualSavings: null,
        reason: "Verified cache-write pricing tiers are unavailable for this model.",
      };
    }

    const writeTier = record.pricing.cacheWrite.tiers.find(
      (tier) =>
        tier.retentionWindow === cacheInput.cacheWriteRetentionWindow
    );

    if (!writeTier) {
      return {
        status: "unavailable",
        baselineMonthlyCost: null,
        scenarioMonthlyCost: null,
        monthlySavings: null,
        annualSavings: null,
        reason: "The requested cache-write retention tier is not verified in the pricing catalog.",
      };
    }

    cacheWritePrice = writeTier.pricePer1M;
  }

  const baselineMonthlyCost = calculateMonthlyCost(workload, prices);

  const uncachedInputTokens =
    workload.avgInputTokens -
    cacheInput.cacheReadTokensPerRequest -
    cacheInput.cacheWriteTokensPerRequest;

  const scenarioInputCost =
    (workload.monthlyRequests / 1_000_000) *
    (
      uncachedInputTokens * prices.input +
      cacheInput.cacheReadTokensPerRequest * (prices.cacheRead ?? 0) +
      cacheInput.cacheWriteTokensPerRequest * (cacheWritePrice ?? 0)
    );

  const scenarioOutputCost =
    (workload.monthlyRequests *
      workload.avgOutputTokens *
      prices.output) /
    1_000_000;

  const scenarioMonthlyCost = scenarioInputCost + scenarioOutputCost;
  const monthlySavings = baselineMonthlyCost - scenarioMonthlyCost;

  return {
    status: "available",
    baselineMonthlyCost,
    scenarioMonthlyCost,
    monthlySavings,
    annualSavings: monthlySavings * 12,
  };
}
