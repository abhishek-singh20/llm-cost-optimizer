# Test Strategy

## Testing Overview

This document outlines the testing approach for the LLM Cost Optimizer. **No tests have been implemented yet — this is a planning document.** The minimum acceptance target is **8 automated tests** as specified in the Credex assignment.

**Test runner:** Vitest (proposed — not yet installed or configured)  
**Status:** All tests are **PLANNED** — not implemented or executed.

---

## Minimum Required Automated Tests (8 Total)

### A. Cost Engine — Minimum 5 Tests

| # | Test Name | Description | Expected Behavior |
|---|-----------|-------------|-------------------|
| 1 | **Base monthly cost calculation** | Given workload(s) with provider, model, monthly requests, avg input/output tokens, calculate base monthly cost using standard short-context input/output pricing from verified pricing sources. | Returns correct monthly cost = (monthlyRequests × avgInputTokens × inputPrice/1M) + (monthlyRequests × avgOutputTokens × outputPrice/1M). Assert exact numeric match for known fixture. |
| 2 | **Model downgrade with quality constraints** | Given a workload with quality requirement "Good enough is fine" and a flagship model, apply model downgrade optimization to the cheapest eligible model in the same tier that satisfies the quality requirement. | Optimized cost < base cost. Downgraded model satisfies quality requirement. Assert correct model selected and cost reduction matches expected delta. |
| 3 | **Prompt caching savings** | Given a workload with repeatedPrefixSharePct > 0 and a model with verified cache-read pricing, calculate cache savings = repeatedPrefixSharePct × monthlyRequests × avgInputTokens × cacheReadPrice/1M. | Savings > 0. Assert exact savings amount matches expected calculation using verified cache-read price. |
| 4 | **Batch processing savings** | Given a workload with batchEligiblePct > 0 and a model with verified batch pricing, calculate batch savings = batchEligiblePct × (standardCost - batchCost). | Savings > 0. Assert exact savings amount matches expected calculation using verified batch price. |
| 5 | **No double-counting (sequential levers)** | Given a workload eligible for multiple optimizations (e.g., model downgrade + prompt caching + batch), verify optimization passes apply sequentially to residual cost: Base → Downgrade → Caching → Batch → Committed Capacity. | Total savings = sum of individual pass savings. Assert no optimization counts the same token twice. Final optimized cost = base - total savings. |

### B. AI Output Validation — Minimum 2 Tests

| # | Test Name | Description | Expected Behavior |
|---|-----------|-------------|-------------------|
| 6 | **Valid structured JSON passes schema** | AI returns valid JSON with single workload matching the response contract (all required fields, correct enums, valid bounds). | Zod schema validation passes. All fields present and valid. Workload accepted for cost engine. |
| 7 | **Invalid AI response rejected** | Test each invalid case: malformed JSON, invalid taskType enum, invalid qualityRequirement enum, out-of-range percentage (>100 or <0), unexpected extra fields, missing required top-level "workloads" array. | Zod validation fails. Clear field-specific error returned. Response rejected; manual entry fallback triggered. |

### C. Additional Test — At Least 1

| # | Test Name | Description | Expected Behavior |
|---|-----------|-------------|-------------------|
| 8 | **Multiple workload aggregation** | User provides 3 workloads with different providers/models. Cost engine calculates each workload's base and optimized cost independently, then aggregates totals. | Returns array of 3 workload results with individual base/optimized/savings. Aggregated totals = sum of individual. No cross-contamination of costs between workloads. |

---

## Edge Cases (Covered by Above Tests)

| Edge Case | Covered In Test |
|-----------|-----------------|
| Zero requests or zero tokens | Test 1 (base cost with zero values returns zero) |
| Missing nullable fields from AI intake (nulls) | Test 6 (nulls allowed, schema passes); Test 7 (required fields enforced) |
| AI unavailable / invalid response → manual fallback | Test 7 (validation failure triggers manual fallback) |
| No double-counting of cache and batch discounts | Test 5 (sequential application verified) |
| Multiple workloads with mixed completeness | Test 8 (each workload handled independently) |
| Zero batch-eligible % or zero repeated-prefix share | Tests 3, 4 (zero savings correctly computed) |
| Quality requirement "Must stay frontier" prevents downgrade | Test 2 (downgrade blocked when quality = "Must stay frontier") |

---

## Test Stack (Proposed — Not Yet Installed)

| Layer | Tool | Status |
|-------|------|--------|
| Unit / Integration | Vitest | **PLANNED** — not installed or configured |
| Mocking | MSW (Mock Service Worker) | **PLANNED** |
| Coverage | c8/istanbul | **PLANNED** |
| CI Integration | GitHub Actions | **PLANNED** |

**All test infrastructure is PLANNED — not yet installed or configured.**

---

## Running Tests (Unavailable Until Configured)

```bash
# Unit & integration (UNAVAILABLE — scripts not configured)
npm run test           # Watch mode
npm run test:run       # Single run
npm run test:coverage  # With coverage report

# E2E (UNAVAILABLE — Playwright not configured)
npm run test:e2e       # Headed
npm run test:e2e:ci    # Headless for CI
```

**All npm test commands are UNAVAILABLE until test scripts are configured in package.json.**

---

## Removed / Not in Scope

The following test categories are **not part of this assignment** and have been removed:

- Anomaly detection and alerts
- Provider usage ingestion / live API monitoring
- Token counting APIs
- Settings save/load features
- Dashboard load / UI interaction (E2E)
- Settings save/load (E2E)
- Provider configuration (E2E)
- Provider adapter interfaces
- Data persistence layer (separate from workload persistence)
- Provider usage analytics
- Real-time cost tracking dashboard
- Anomaly detection
- Budget forecasting
- Team/project cost allocation

---

## Acceptance Criteria

**Minimum acceptance: 8 automated tests passing** (Tests 1–8 above).  
**Status:** All tests are **PLANNED** — not implemented or executed.  
**No test coverage or passing results exist.**

---

*This is a planning document. Test implementation will begin after Part 1 documentation review is complete.*