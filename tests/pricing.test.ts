import { describe, expect, it } from "vitest";
import {
  pricingCatalog,
  getPricingForModel,
  getPricingByProvider,
  getVerifiedPricing,
  getUnverifiedPricing,
  getCatalogOptionsByProvider,
  validateCatalog,
} from "../app/lib/pricing";

describe("Pricing catalog", () => {
  it("validates the existing pricing catalog", () => {
    expect(validateCatalog(pricingCatalog).valid).toBe(true);
    expect(validateCatalog(pricingCatalog).problems).toEqual([]);
  });

  it("finds a verified OpenAI model", () => {
    const model = getPricingForModel("OpenAI", "gpt-6.3-astra");

    expect(model).toBeDefined();
    expect(model?.metadata.modelIdStatus).toBe("VERIFIED");
  });

  it("returns undefined for an unknown model", () => {
    expect(
      getPricingForModel("OpenAI", "unknown-model-id")
    ).toBeUndefined();
  });

  it("returns only records belonging to the requested provider", () => {
    const records = getPricingByProvider("OpenAI");

    expect(records.length).toBeGreaterThan(0);
    expect(records.every((record) => record.provider === "OpenAI")).toBe(true);
  });

  it("separates verified and unverified pricing records", () => {
    const verified = getVerifiedPricing();
    const unverified = getUnverifiedPricing();

    expect(verified.length).toBeGreaterThan(0);
    expect(unverified.length).toBeGreaterThan(0);

    expect(
      verified.every(
        (record) =>
          record.metadata.modelIdStatus === "VERIFIED" &&
          record.metadata.pricingCoverage.standard === "VERIFIED"
      )
    ).toBe(true);

    expect(
      unverified.every(
        (record) =>
          record.metadata.modelIdStatus !== "VERIFIED" ||
          record.metadata.pricingCoverage.standard !== "VERIFIED"
      )
    ).toBe(true);
  });

  it("detects duplicate model records", () => {
    const duplicateCatalog = {
      ...pricingCatalog,
      records: [
        ...pricingCatalog.records,
        pricingCatalog.records[0],
      ],
    };

    const result = validateCatalog(duplicateCatalog);

    expect(result.valid).toBe(false);
    expect(result.problems.some((problem) => problem.includes("Duplicate model record"))).toBe(true);
  });

  it("provides model options for all supported providers", () => {
    const options = getCatalogOptionsByProvider();

    expect(Object.keys(options)).toHaveLength(6);
    expect(options.OpenAI.length).toBeGreaterThan(0);
    expect(options.Anthropic.length).toBeGreaterThan(0);
    expect(options["Google Gemini"].length).toBeGreaterThan(0);
    expect(options.Mistral.length).toBeGreaterThan(0);
    expect(options.DeepSeek.length).toBeGreaterThan(0);
    expect(options.Groq.length).toBeGreaterThan(0);
  });
});
