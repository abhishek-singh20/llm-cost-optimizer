import { describe, expect, it } from "vitest";
import {
  calculateBaseCost,
  calculateBatchScenario,
  calculateCacheScenario,
  type CostEngineWorkload,
} from "../app/lib/cost-engine";

const workload: CostEngineWorkload = {
  provider: "OpenAI",
  model: "gpt-6.3-astra",
  monthlyRequests: 1000,
  avgInputTokens: 500,
  avgOutputTokens: 200,
  repeatedPrefixShare: 50,
  batchEligible: 50,
};

describe("Cost calculation engine", () => {
  it("calculates base monthly and annual cost", () => {
    const result = calculateBaseCost(workload);

    expect(result.status).toBe("available");
    expect(result.monthlyCost).toBeCloseTo(12);
    expect(result.annualCost).toBeCloseTo(144);
  });

  it("rejects negative workload values", () => {
    const result = calculateBaseCost({
      ...workload,
      monthlyRequests: -1,
    });

    expect(result.status).toBe("invalid");
    expect(result.monthlyCost).toBeNull();
  });

  it("returns unavailable for an unknown model", () => {
    const result = calculateBaseCost({
      ...workload,
      model: "unknown-model-id",
    });

    expect(result.status).toBe("unavailable");
  });

  it("calculates batch processing savings", () => {
    const result = calculateBatchScenario(workload);

    expect(result.status).toBe("available");
    expect(result.baselineMonthlyCost).toBeCloseTo(12);
    expect(result.scenarioMonthlyCost).toBeCloseTo(9);
    expect(result.monthlySavings).toBeCloseTo(3);
    expect(result.annualSavings).toBeCloseTo(36);
  });

  it("rejects cache tokens above the repeated-prefix allowance", () => {
    const result = calculateCacheScenario(workload, {
      cacheReadTokensPerRequest: 200,
      cacheWriteTokensPerRequest: 100,
      cacheWriteRetentionWindow: "30min",
    });

    expect(result.status).toBe("invalid");
    expect(result.scenarioMonthlyCost).toBeNull();
  });

  it("calculates cache read and write savings", () => {
    const result = calculateCacheScenario(workload, {
      cacheReadTokensPerRequest: 100,
      cacheWriteTokensPerRequest: 100,
      cacheWriteRetentionWindow: "30min",
    });

    expect(result.status).toBe("available");
    expect(result.baselineMonthlyCost).toBeCloseTo(12);
    expect(result.scenarioMonthlyCost).toBeCloseTo(11.44);
    expect(result.monthlySavings).toBeCloseTo(0.56);
    expect(result.annualSavings).toBeCloseTo(6.72);
  });

  it("requires a retention window when cache writes are used", () => {
    const result = calculateCacheScenario(workload, {
      cacheReadTokensPerRequest: 100,
      cacheWriteTokensPerRequest: 100,
    });

    expect(result.status).toBe("invalid");
  });
});
