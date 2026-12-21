# Landing Page Copy

## Overview

This document contains **draft, pre-launch marketing copy** for the LLM Cost Optimizer landing page. **No features are implemented or deployed.** This is pre-launch planning copy for an MVP that has not been built. All features described are **planned** unless explicitly marked as implemented. No customer outcomes, metrics, security certifications, or product capabilities are claimed as real.

---

## Hero Section

### Headline Options (Testing — All Planned)

1. **"Estimate Your LLM Costs Before You Spend"**
2. **"Model Workloads. Compare Providers. Optimize Spend."**
3. **"LLM Cost Analysis Before You Commit"**
4. **"Plan LLM Workloads. Compare Costs. Save Money."**

### Subheadline (Planned)

> Manually enter your LLM workloads — provider, model, request volume, tokens, and optimization preferences — and get a deterministic cost estimate with optimization alternatives. Optional AI-assisted intake converts natural-language descriptions into structured workload data. **No live API connections, no real-time monitoring, no automatic usage ingestion.**

### Primary CTA (Planned)

- **Text:** "Join the Waitlist for Early Access" (proposed; waitlist not implemented)
- **Secondary:** "View Documentation"

### Trust Indicators (Not Applicable — Pre-Launch)

- No customer logos, certifications, or usage metrics exist yet
- Placeholder: "Coming after real customer feedback"

---

## Problem Section

### Headline: "LLM Costs Are Hard to Predict"

### Pain Points (Hypothesized)

| Problem | Description |
|---------|-------------|
| **No unified cost model** | Each provider has different pricing, billing cycles, and token definitions — making cross-provider comparison manual and error-prone |
| **Surprise bills** | Without upfront modeling, actual spend often exceeds projections |
| **Model selection by habit** | Engineers choose models by familiarity, not cost-effectiveness for the specific task |
| **No optimization visibility** | Hard to know if a cheaper model, batch processing, or prompt caching would work for a given workload |
| **Manual spreadsheet modeling** | Teams build one-off spreadsheets that break when pricing or workloads change |

---

## Solution Section

### Headline: "Model Your Workloads. Compare Costs. Optimize With Confidence."

### Feature Highlights (All Planned — Not Implemented)

#### 1. Manual Workload Input (Planned)
> Enter workloads manually: provider, model, monthly requests, average input/output tokens, task type, quality requirement, repeated-prefix share %, and batch-eligible %. Add multiple workload lines. All fields editable.

#### 2. Optional AI-Assisted Intake (Planned — Optional)
> Paste a natural-language description of your workload; AI converts it into structured workload entries for review and editing. **Manual entry always works without AI.**

#### 3. Multi-Provider Pricing Catalog (Planned)
> Candidate model IDs and pricing are tracked against official provider sources with separate verification statuses and dates. Model ID verification does not imply pricing verification. Pricing research is incomplete; only individually verified model and pricing entries should be used in calculations.

#### 4. Deterministic Cost Engine (Planned)
> Planned calculations use verified input/output prices. Optimization passes are applied sequentially: quality-constrained model downgrade, prompt caching using eligible cached input tokens and verified cache-read/cache-write rates, batch processing using eligible request volume and verified batch discounts, request routing, and committed capacity where official pricing and eligibility are verified. The calculation design must track eligible volume to avoid double-counting savings.

#### 5. Optimization Results Dashboard (Planned)
> Current estimated monthly spend, optimized estimated spend, potential annual savings, per-workload breakdown with before/after each optimization, ranked alternatives with trade-offs.

#### 6. Email Lead Capture & Shareable Reports (Planned)
> Capture email for follow-up. Generate shareable public report URLs with UUID — private information (email, company) excluded.

---

## Social Proof (Not Available — Pre-Launch)

> **No customer testimonials exist yet.** Genuine testimonials will only be added after real customer feedback is collected during alpha/beta phases.
>
> *Placeholder: "Customer testimonials coming after alpha launch."*

---

## Pricing (Unvalidated Hypotheses — Not Finalized)

### Pricing Tiers (Proposed Post-MVP — Unvalidated)

| Tier | Target | Price (Hypothesis) | Proposed Features (Post-MVP — Unvalidated) |
|------|--------|-------------------|--------------------------------------------|
| Free | Individuals, small projects | $0/mo | 3 workloads, 2 providers, 30-day history, manual entry only |
| Pro | Individual developers, small teams | $19–29/mo (assumption) | Unlimited workloads, all providers, AI intake, 1yr history, shareable reports |
| Team | Growing teams | $49–99/mo (assumption) | Multi-user, SSO, API access, unlimited history |
| Enterprise | Large orgs | Custom (assumption) | On-prem option, custom contracts, dedicated support |

**Status:** All prices, tiers, and features are **unvalidated proposals** — not validated, not finalized, and **not part of the current MVP scope**. Features listed (SSO, API access, multi-user, on-prem, dedicated support, 1yr history, AI intake) are **proposed post-MVP features** and are not implemented or required for the current MVP. No pricing page exists.

---

## FAQ (Draft — Reflects Planned MVP Scope)

**Q: Which providers and models do you support?**
A: The planned catalog covers OpenAI, Anthropic, Google, Mistral, DeepSeek, and Groq. Model IDs and pricing have separate verification statuses. Some model IDs remain unverified, and pricing research is incomplete. Only individually verified model and pricing entries should be used in calculations. No live provider API connections are planned.

**Q: Do you connect to my provider accounts or ingest live usage?**
A: No. This is **not** a live monitoring or usage-ingestion product. You manually enter workload parameters (or use optional AI intake). We do not connect to provider APIs, fetch live usage, or store API keys.

**Q: How accurate are the cost calculations?**
A: The planned catalog uses official public pricing sources and records verification dates. Pricing research is incomplete and dated December 19, 2026. Long-context premiums, batch discounts, cache rates, and committed-capacity rates must only be used where officially documented and verified. No 24-hour pricing updates are promised.

**Q: Is my data secure? Do you store API keys?**
A: The planned product will not connect to your provider accounts or request your provider API keys. Data storage, retention, and privacy terms have not yet been finalized or implemented. Optional AI-assisted intake may send workload text to an AI provider through a server-side integration. Data handling details must be disclosed before launch.

**Q: Can I self-host?**
A: Self-hosting is a proposed post-MVP feature (Enterprise tier hypothesis). Not available in MVP. No timeline committed.

**Q: What's the implementation time?**
A: The planned product is a browser-based web application. It is not yet deployed or available. Manual entry and optional AI-assisted intake are planned; final setup and AI provider configuration details have not been finalized.

**Q: What optimization levers are included?**
A: Planned levers include quality-constrained model downgrade, prompt caching using eligible cached tokens and verified cache-read/cache-write pricing, batch processing using eligible request volume and verified discounts, request routing, and committed capacity where official pricing and eligibility are verified. Savings must be calculated sequentially without double-counting.

---

## Footer CTA

### Estimate Your LLM Workload Costs Before You Commit

**Join the waitlist for early access.** (Proposed CTA; waitlist functionality is not yet implemented.)

[Join Waitlist] [Read Documentation]

---

*This document is **draft, pre-launch copy** for a planned MVP. No features are implemented, deployed, or available. No customer outcomes, metrics, security certifications, or product capabilities are claimed as real. All claims are planned or hypothesized. Document will be updated as implementation progresses and real customer feedback is collected.*