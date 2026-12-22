# Landing Page Copy

## Document Status

This document contains marketing copy and positioning proposals for the implemented LLM Cost Optimizer MVP.

The application is deployed and publicly accessible. Core workload calculation, pricing lookup, batch and caching scenarios, report generation, and lead capture are implemented.

AI-assisted natural-language intake and advanced optimization recommendations remain planned.

## Hero Section

### Headline Options

1. **Estimate Your LLM Costs Before You Spend**
2. **Model Workloads. Compare Providers. Understand Costs.**
3. **Plan LLM Workloads Before You Commit**
4. **Analyze LLM Costs With Workload-Based Estimates**

### Subheadline

Enter your LLM workload details manually, including provider, model, monthly requests, and token usage. Get deterministic monthly and annual cost estimates with batch processing and prompt caching scenarios.

No live API connections, real-time monitoring, or automatic usage ingestion.

### Primary CTA

- **Text:** Try the Cost Calculator
- **Secondary:** View Project Documentation

### Trust Indicators

- Workload-based cost estimation.
- Deterministic calculation engine.
- Multiple provider pricing catalog.
- No provider API keys required.

No customer testimonials, certifications, or independently verified customer outcomes are claimed.

## Problem Section

### Headline: LLM Costs Are Difficult to Predict

### Pain Points

| Problem | Description |
|---------|-------------|
| Different provider pricing | Providers use different input, output, caching, and batch pricing structures. |
| Uncertain workload costs | Teams may struggle to estimate costs before deploying an LLM workload. |
| Model selection | Choosing a model without comparing workload requirements can lead to unnecessary spending. |
| Optimization visibility | Batch processing and prompt caching can affect costs, but savings depend on workload eligibility. |
| Manual calculations | Spreadsheet-based cost estimates can become difficult to maintain. |

---

## Solution Section

### Headline: Model Your Workloads. Understand Your Costs.

### Implemented Features

#### 1. Manual Workload Input
Enter provider, model, monthly requests, average input/output tokens, task type, and quality requirements. Multiple workloads can be included in one report.

#### 2. Multi-Provider Pricing Catalog
The catalog includes OpenAI, Anthropic, Google, Mistral, DeepSeek, and Groq. Pricing records maintain verification status. Unverified pricing must not be treated as confirmed.

#### 3. Deterministic Cost Engine
Calculates estimated monthly and annual costs using available pricing records and workload inputs.

#### 4. Batch Processing Scenario
Estimates potential savings for the portion of workload eligible for batch processing, using configured pricing data.

#### 5. Prompt Caching Scenario
Estimates potential savings using eligible repeated-prefix tokens and applicable cache pricing inputs.

#### 6. Results Dashboard and Reports
Displays workload estimates, aggregate costs, and optimization scenarios. Users can generate a report with a UUID-based URL and retrieve the saved report.

#### 7. Email Lead Capture
Users can submit their name and email address with consent to receive project updates.

## Planned Features

The following capabilities are not implemented in the current MVP:

- AI-assisted natural-language workload intake.
- Advanced model downgrade recommendations.
- Intelligent request routing recommendations.
- Committed-capacity optimization.
- API rate limiting and request body size limits.
- Expanded report privacy and access controls.

---

## Social Proof

No customer testimonials or independently verified customer outcomes are currently available.

Genuine testimonials will only be added after real customer feedback is collected.

---

## Pricing

The product does not currently have finalized commercial pricing or subscription tiers.

Any future Free, Pro, Team, or Enterprise plans are proposals only and require customer validation.

Potential future features such as SSO, multi-user access, API access, self-hosting, and dedicated support are not part of the current MVP.

---

## FAQ

**Q: What does LLM Cost Optimizer do?**

A: It estimates LLM workload costs using manually entered workload information and available pricing records. It also provides batch processing and prompt caching cost scenarios.

**Q: Which providers are included?**

A: The catalog includes OpenAI, Anthropic, Google, Mistral, DeepSeek, and Groq. Individual model and pricing records may have different verification statuses.

**Q: Does it monitor live API usage?**

A: No. It is a workload-based estimation tool, not a real-time monitoring or usage-ingestion platform.

**Q: Do I need to provide provider API keys?**

A: No provider API keys are required for the current cost calculation workflow.

**Q: How accurate are the estimates?**

A: Estimates depend on the entered workload values and the availability and verification status of pricing records. Actual provider bills may differ.

**Q: Does it use AI to calculate costs?**

A: No. Cost calculations use a deterministic calculation engine. AI-assisted natural-language intake remains planned.

**Q: Can I generate a report?**

A: Yes. The application supports report generation and retrieval through UUID-based report URLs. Public report privacy and access controls still require further review.

---

## Footer CTA

### Estimate Your LLM Workload Costs Before You Commit

Explore the calculator and compare estimated costs across supported providers and optimization scenarios.

**Primary CTA:** Try the Cost Calculator

**Secondary CTA:** View Project Documentation

---

## Product Limitations and Disclaimers

- Cost estimates are not guaranteed provider billing amounts.
- Pricing availability and verification status vary by model.
- The application does not monitor live provider usage.
- AI-assisted intake and advanced model recommendations are not yet implemented.
- Public report privacy and access controls require further review.
- No customer savings or performance outcomes are claimed.

---

*This document describes the current MVP positioning and proposed marketing copy. Update it as product capabilities and verification status change.*
