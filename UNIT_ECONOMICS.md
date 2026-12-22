# Unit Economics

## Overview

This document models the unit economics of the LLM Cost Optimizer business. This is an assumption-based illustrative financial model, not a model based on actual operating data. All figures are **assumptions or hypotheses** unless explicitly marked as verified. No customer numbers, revenue, conversion rates, or actual operating costs have been measured.

---

## Revenue Model (Assumptions — Not Validated)

### SaaS Subscription (Primary — Proposed Post-MVP)

| Tier | Monthly Price (Hypothesis) | Annual Price (12 × Monthly, No Discount) | Annual Price (If 10% Discount, Hypothesis) | Target Margin (Target) |
|------|----------------------------|------------------------------------------|-----------------------------------------------|------------------------|
| Free | $0 | $0 | $0 | N/A (acquisition) |
| Pro | $19–29/mo (assumption) | $228–348/yr (12 × monthly) | $205–313/yr (10% discount, hypothesis) | >80% (target) |
| Team | $49–99/mo (assumption) | $588–1,188/yr (12 × monthly) | $529–1,069/yr (10% discount, assumption) | >85% (target) |
| Enterprise | Custom (assumption) | Custom (assumption) | Custom (assumption) | >75% (target) |

**Status:** All prices, tiers, and features are **unvalidated proposals** — not validated, not finalized, and **not part of the current MVP scope**. Features listed (SSO, API access, multi-user, on-prem, dedicated support, 1yr history, AI intake) are **proposed post-MVP features** and are not implemented or required for the current MVP. See GTM.md for details.

**Annual Pricing Note:** Annual prices shown as 12 × monthly (no discount) and with an assumed 10% discount (hypothesis). No discount strategy has been validated.

### Usage-Based (Secondary — Future, Unplanned)
- Per-seat overages
- API call volume
- Data retention extensions

---

## Cost Structure (Assumptions — Not Verified)

### Cost Classification: Shared vs. Per-Customer

| Cost Component | Classification | Allocation Method (Assumption) |
|----------------|----------------|--------------------------------|
| **Hosting** (Vercel Pro / AWS) | Shared (mostly fixed) | Base cost + per-customer marginal allocation (assumption: $20/mo base + $0–$30/cust) |
| **Database** (PostgreSQL/SQLite) | Shared (mostly fixed) | Base cost + per-customer marginal allocation (assumption: $5/mo base + $0–$10/cust) |
| **Monitoring/Logging** (Sentry/Logtail) | Shared (mostly fixed) | Base cost + per-customer marginal allocation (assumption: $0–$10 base + $0–$10/cust) |
| **AI Intake API calls** | Per-customer (variable) | Per intake request; capped at $5/day per assignment |
| **Email/Transactional** | Per-customer (variable) | Volume-based |
| **Payment Processing** (Stripe) | Per-customer (variable) | 2.9% + $0.30 per transaction |

**Note:** Hosting, database, and monitoring are primarily **shared fixed costs** with small per-customer marginal allocations. They are **not** purely per-customer costs. The "per-customer" ranges below reflect marginal allocation assumptions for illustrative scenarios only.

---

## Cost Structure (Assumptions — Not Verified)

### Variable Costs (Per Customer/Month) — Assumptions Only

| Cost Component | Free Tier | Pro Tier | Team Tier | Enterprise | Notes |
|----------------|-----------|----------|-----------|------------|-------|
| **AI Intake API calls** (our usage) | $0 (no AI) | $0.50–2.00 (assumption) | $2–5 (assumption) | $5–20 (assumption) | **Unverified** — provider, model, token usage, and official pricing not yet selected; capped at **$5/day hard cap** per assignment |
| **Hosting marginal allocation** | $0 (hobby) | $0–30 (assumption) | $0–50 (assumption) | $0–100 (assumption) | Marginal allocation only; base $20/mo Vercel Pro is shared fixed cost |
| **Database marginal allocation** | $0 (SQLite) | $0–10 (assumption) | $0–25 (assumption) | $0–50 (assumption) | Marginal allocation only; base $5/mo is shared fixed cost |
| **Email/Transactional** (Resend/SendGrid) | $0 (free tier) | $5–10 (assumption) | $10–30 (assumption) | $30–100 (assumption) | Volume-based |
| **Monitoring/Logging marginal** | $0 (free tier) | $0–10 (assumption) | $0–20 (assumption) | $0–50 (assumption) | Marginal allocation only |
| **Payment Processing** (Stripe 2.9% + $0.30/txn) | N/A | $0.85–1.14 (2.9% of $19–29 + $0.30/txn) | $1.72–3.17 (2.9% of $49–99 + $0.30/txn) | Variable | Assumes 1 successful transaction/month per customer; $0.30 fixed fee per transaction |
| **Total Variable (Est.)** | **$0** | **$6.35–63.14** | **$13.72–133.17** | **$35–320 + Stripe** | **Recalculated from components; rough estimates only** |

**Recalculation Details:**

**Pro Tier:**
- Minimum: $0.50 (AI) + $0 (hosting) + $0 (database) + $5 (email) + $0 (monitoring) + ($19 × 2.9% = $0.551) + $0.30 (Stripe fee) = **$6.351** ≈ **$6.35**
- Maximum: $2.00 (AI) + $30 (hosting) + $10 (database) + $10 (email) + $10 (monitoring) + ($29 × 2.9% = $0.841) + $0.30 = **$63.141** ≈ **$63.14**
- **Total: $6.35–$63.14**

**Team:**
- Minimum: $2.00 (AI) + $0 (hosting) + $0 (database) + $10 (email) + $0 (monitoring) + ($49 × 2.9% = $1.421) + $0.30 = **$13.721** ≈ **$13.72**
- Maximum: $5.00 (AI) + $50 (hosting) + $25 (database) + $30 (email) + $20 (monitoring) + ($99 × 2.9% = $2.871) + $0.30 = **$133.171** ≈ **$133.17**
- **Total: $13.72–$133.17**

**Enterprise:**
- Non-payment components minimum: $5 (AI) + $0 + $0 + $30 (email) + $0 = **$35**
- Non-payment components maximum: $20 + $100 + $50 + $100 + $50 = **$320**
- Stripe: Variable — 2.9% × custom monthly price + $0.30 per transaction
- **Total: $35–$320 + Stripe (variable)**

**Stripe Note:** 2.9% + $0.30 per transaction. Assumes 1 successful transaction/month per paid customer. The $0.30 fixed fee is included in the per-transaction cost. Transaction volume assumption: 1 successful charge/month per paid customer.

---

### Fixed Costs (Monthly) — Shared Operating Costs

| Cost Component | Monthly Estimate | Notes |
|----------------|------------------|-------|
| Development (founder time) | $0 (sweat equity) | Not counted in unit economics |
| Domain/SSL | ~$10 | |
| Legal/Compliance (baseline) | $50–200 (assumption) | Terms, privacy, basic compliance |
| Accounting/Bookkeeping | $50–150 (assumption) | |
| **Hosting base (Vercel Pro)** | $20 | Shared fixed cost |
| **Database base (Managed Postgres)** | $5–20 | Shared fixed cost |
| **Monitoring/Logging base** | $0–10 | Shared fixed cost |
| **Total Fixed (Est.)** | **$135–410** | **Rough estimates only; shared across all customers** |

**Note:** Fixed costs are **shared operating costs**, not per-customer. They are allocated across all customers in break-even analysis. Duplicate Legal/Accounting rows removed; hosting/DB/monitoring bases listed once.

---

## Unit Economics Calculations (Formulas — No Data to Calculate)

### Margin Definitions

| Term | Definition |
|------|------------|
| **Gross Profit** | Revenue − Direct Variable Costs (per customer) |
| **Gross Margin %** | Gross Profit / Revenue × 100 |
| **Contribution Margin** | Revenue − Variable Costs (per customer) — *equivalent to Gross Profit when no separate COGS* |
| **Contribution Margin %** | Contribution Margin / Revenue × 100 |
| **Operating Profit** | Revenue − Variable Costs − Shared Fixed Operating Costs − Other Operating Expenses |
| **Fixed Operating Costs** | Shared infrastructure + overhead (hosting base, DB base, monitoring base, legal, accounting, domain) |

### Per-Customer Metrics (Targets — Not Measured)

| Metric | Free | Pro | Team | Enterprise |
|--------|------|-----|------|------------|
| ARPU (Monthly) | $0 | $19–29 (hypothesis) | $49–99 (hypothesis) | Custom (hypothesis) |
| Variable Cost (Est.) | $0 | $6.35–63.14 (est.) | $13.72–133.17 (est.) | $35–320 + Stripe (est.) |
| **Gross Profit** | N/A | $19–29 minus var cost | $49–99 minus var cost | Custom minus var cost |
| **Gross Margin %** | N/A | Can be negative if var cost > revenue | Can be negative if var cost > revenue | Custom |
| **Contribution Margin** | N/A | Gross Profit (same when no separate COGS) | Gross Profit (same when no separate COGS) | Custom |
| **Contribution Margin %** | N/A | Can be negative | Can be negative | Custom |
| Target Margin | N/A | >80% (target) | >85% (target) | >75% (target) |
| Payback Period (months) | N/A | TBD | TBD | TBD |
| LTV | N/A | TBD | TBD | TBD |
| CAC | TBD | TBD | TBD | TBD |
| LTV:CAC Ratio | N/A | Target >3:1 (target) | Target >3:1 (target) | Target >3:1 (target) |

**Critical Note:** With current cost assumptions, **variable costs can exceed revenue** for Pro and Team tiers (e.g., Pro revenue $19–29 vs. variable cost up to $63.14). **Gross margin can be negative.** Positive contribution margin requires verified, lower costs and/or higher prices. **All values above are targets/hypotheses — no actual data exists.**

---

## Break-Even Analysis (Formula Only)

```
Break-even customers = Total Shared Fixed Operating Costs / Blended Positive Contribution Margin per Customer
```

- **Total Shared Fixed Operating Costs (monthly):** $135–410 (est.) — hosting base $20, DB base $5–20, monitoring base $0–10, legal $50–200, accounting $50–150, domain ~$10
- **Blended Contribution Margin:** Weighted average across tiers (unknown mix; can be negative)
- **Break-even Customers:** Cannot calculate without verified costs, verified pricing, actual tier mix, and **positive contribution margin**
- **Critical:** Break-even cannot be calculated if contribution margin is zero or negative.

---

## AI API Spend Limits (Assignment Constraints)

| Constraint | Value | Implementation |
|------------|-------|----------------|
| **AI Intake Daily Cap** | Proposed $5/day hard cap (not implemented) | Atomic, concurrency-safe spend accounting in AI Intake Proxy (e.g., Redis INCR with Lua script or DB transaction); reject requests with 429 when daily spend ≥ $5 |
| **Monthly AI Spend Ceiling** | Theoretical max ~$150/mo (30 × $5) | Not a guaranteed ceiling — actual spend depends on usage; budget alert at 80% ($4/day) |
| **Per-Request Cost** | **Unverified** — provider, model, token usage, and official pricing not yet selected | Do not imply Claude or GPT-4o-mini selected; cost per call TBD |
| **Max Daily Intake Calls** | Depends on model/pricing (TBD) | TBD |

**Hard Cap Implementation (Required Before Enabling AI Intake — Not Implemented):**
- Atomic, concurrency-safe spend accounting in AI Intake Proxy (e.g., Redis INCR with Lua script or DB transaction with row-level locking)
- Reject requests with 429 when daily spend ≥ $5
- **Fail-closed:** If spend tracking is unavailable (Redis/DB down), reject AI intake requests and fall back to manual entry
- **Manual workload entry MUST continue working** when AI budget is exhausted or AI service is unavailable
- Budget alert at 80% ($4/day) for observability

**Monthly Ceiling Note:** $150/mo (30 × $5) is a **theoretical maximum over 30 days**, not a guaranteed monthly ceiling. Actual spend depends on daily usage patterns; some days may have $0 spend.

---

## AI API Cost Assumptions (Unverified)

| Parameter | Value | Status |
|-----------|-------|--------|
| Provider | Not selected | Unverified |
| Model | Not selected | Unverified |
| Input tokens per intake call | TBD | Unverified |
| Output tokens per intake call | TBD | Unverified |
| Input price / 1M tokens | TBD | Unverified |
| Output price / 1M tokens | TBD | Unverified |
| **Estimated cost per intake call** | **Unverified — not selected** | **Do not imply Claude or GPT-4o-mini selected** |

**Note:** The $0.001–0.01 per call range previously shown was an unverified placeholder. Actual cost depends on provider selection, model, token usage, and official pricing. All AI cost figures remain **unverified** until provider, model, and pricing are selected and tested.

---

## MVP Scope Alignment (Per Assignment & GTM.md)

| Scope Element | Included in Unit Economics |
|---------------|----------------------------|
| Workload input form + persistence | ✅ Hosting/DB marginal allocation included |
| AI-assisted intake (optional) | ❌ Planned only; intake and spend cap are not implemented |
| Multi-provider pricing catalog | ✅ No incremental cost (local JSON) |
| Deterministic cost engine | ✅ No incremental cost (local compute) |
| Optimization scenarios | ✅ Batch and caching implemented; downgrade and routing recommendations not implemented |
| Results dashboard + savings breakdown | ✅ Hosting/DB marginal allocation included |
| Email lead capture + persistence | ✅ Email service + DB marginal allocation modeled |
| UUID-based report retrieval | ✅ Hosting/DB costs modeled; privacy review pending, PII exclusion not verified |
| **Not in MVP (excluded from economics):** | |
| Real-time monitoring / live API ingestion | ❌ Excluded |
| Anomaly detection / alerts | ❌ Excluded |
| Budget forecasting | ❌ Excluded |
| Team/project cost allocation | ❌ Excluded |
| SSO, multi-user, on-prem, dedicated support | ❌ Post-MVP (excluded) |

---

## Break-Even Scenarios (Illustrative Only — Requires Positive Contribution Margin)

| Scenario | Assumptions | Break-even Customers (Est.) |
|----------|-------------|----------------------------|
| **Illustrative only** | Fixed $200; Avg contrib. margin $15 | ~14 customers |
| **Illustrative only** | Fixed $300; Avg contrib. margin $10 | ~30 customers |
| **Illustrative only** | Fixed $400; Avg contrib. margin $5 | ~80 customers |

**Critical:** These scenarios assume **positive contribution margin**. With current cost assumptions, contribution margin can be negative. **Actual break-even cannot be calculated without verified costs, verified pricing, positive contribution margin, and actual tier mix.**

---

## Sensitivity Analysis (Illustrative)

| Scenario | Variable Cost Change | Price Change | Effect on Break-even |
|----------|---------------------|--------------|---------------------|
| Base case | — | — | Baseline |
| AI cost 2× | +100% AI costs | — | Increases (if contrib. margin positive) |
| Vercel base 2× | +100% shared hosting | — | Increases (higher fixed costs) |
| Price -20% | — | -20% | Increases significantly (reduces contrib. margin) |
| Churn +50% | — | — | Increases (higher CAC amortization) |

---

## Assumptions (Explicitly Labeled)

| Assumption | Status |
|------------|--------|
| Pro price $19–29/mo | Hypothesis |
| Team price $49–99/mo | Hypothesis |
| Free→Pro conversion 10% | Hypothesis |
| Monthly churn <5% | Hypothesis |
| AI intake cost $0.50–2/cust/mo | Assumption (capped at $5/day) |
| Hosting marginal $0–30/cust/mo (Pro) | Assumption |
| Database marginal $0–10/cust/mo (Pro) | Assumption |
| CAC $50–200 (content/SEO) | Hypothesis |
| Churn <5% monthly | Hypothesis |
| Expansion revenue 10–20% | Hypothesis |
| Stripe 2.9% + $0.30/txn, 1 txn/mo | Assumption |
| Shared hosting base $20/mo (Vercel Pro) | Assumption |
| Shared DB base $5–20/mo | Assumption |
| Shared monitoring base $0–10/mo | Assumption |

---

## Unsupported Claims Removed / Qualified

| Original Claim | Correction |
|----------------|------------|
| "Target margin >80%" | Qualified as **target** — not achieved |
| "LTV:CAC >3:1" | Qualified as **target** — not measured |
| "Payback period X months" | Removed — no data |
| "Break-even at X customers" | Qualified as **illustrative only** — requires positive contrib. margin |
| "Infrastructure scaling curve" | Marked as **assumption** — not measured |
| "Positive margins at current assumptions" | **False** — variable costs can exceed revenue |

---

## Verification Checklist (Per Assignment)

| Requirement | Status |
|-------------|--------|
| Revenue assumptions mathematically consistent | ✅ Annual = 12 × monthly (no discount) or 10% discount (hypothesis) |
| Assumptions vs. verified data distinguished | ✅ All labeled assumption/hypothesis/target |
| Infrastructure, DB, hosting, email, AI API costs included | ✅ Modeled with shared vs. per-customer distinction |
| $5/day AI spend cap addressed | ✅ Hard cap with atomic accounting, fail-closed, manual fallback |
| No invented customer numbers/revenue | ✅ All labeled hypothesis/assumption/estimate |
| Matches MVP scope & GTM.md | ✅ Post-MVP features excluded from MVP economics |
| Post-MVP monetization labeled | ✅ Labeled "proposed post-MVP — unvalidated" |
| Unsupported claims removed/qualified | ✅ Negative gross margins possible; targets labeled targets |
| Annual pricing = 12 × monthly (or explicit discount) | ✅ 12× shown; 10% discount labeled hypothesis |
| Variable cost arithmetic corrected | ✅ Recalculated: Pro $6.35–63.14, Team $13.72–133.17, Enterprise $35–320 + Stripe |
| Shared vs. per-customer costs separated | ✅ Shared fixed vs. marginal variable separated |
| Contribution margin vs. gross margin distinguished | ✅ Definitions provided; negative margins possible shown |
| $5/day AI cap with atomic accounting, fail-closed | ✅ Detailed in AI Spend Limits section |
| AI cost labeled unverified; no provider implied | ✅ Explicitly stated unverified; no provider named |
| Stripe 2.9% + $0.30 shown separately | ✅ Per-transaction fee shown; percentage and fixed fee separated |
| Fixed cost duplicates removed | ✅ Legal/Accounting listed once; hosting/DB/monitoring bases listed once |
| Gross margin vs. contribution margin distinguished | ✅ Definitions provided; negative margins possible shown |
| Break-even formula uses contribution margin | ✅ Formula corrected; requires positive contrib. margin |

---

## Remaining Gaps (Require Validation)

| Gap | When Resolvable |
|-----|-----------------|
| Actual AI intake cost per call | After AI provider selected + testing |
| Vercel/AWS actual usage costs | After traffic at scale |
| Database cost at scale | After user load |
| Actual CAC (content/SEO/ads) | After marketing execution |
| Actual churn rate | After paid launch |
| Free→Pro conversion rate | After pricing live |
| Payment failure rates | After Stripe live |
| Actual support cost per tier | After paid users onboarded |
| Shared fixed cost allocation method | After architecture finalized |

---

*This document reflects assumption-based unit economics as of December 22, 2026. No actual operating or customer financial data has been used. All figures are assumptions or targets. **Variable costs can exceed revenue under current assumptions; gross margins can be negative.** Do not use for financial planning. Document will be updated as real data becomes available.*