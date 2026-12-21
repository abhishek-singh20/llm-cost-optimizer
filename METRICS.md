# Metrics & KPIs

## Overview

This document defines the metrics and KPIs for the MVP of the LLM Cost Optimizer, a workload-based LLM cost calculation and optimization web application. It is a definition document only: no metrics have been tracked, no analytics or instrumentation has been implemented, and no product feature is live.

**Status of every metric below: NOT MEASURED.** All analytics and instrumentation required to produce these values are **PLANNED / NOT IMPLEMENTED**.

The MVP scope covered here is limited to:

- Landing page visits
- Workload calculation completion
- Workload lines per calculation
- Optional AI intake and structured-output validation
- Manual fallback to manual entry
- Results generated
- Lead capture
- Shareable reports
- Cost calculation errors
- Page performance and accessibility

Explicitly out of scope and not tracked: provider account connections, alerts, anomaly detection, applying recommendations, live provider sync, and background sync jobs. These are listed in "Out-of-Scope Metrics".

No traffic, conversion, error, performance, or accessibility data exists. Targets shown are proposals or PENDING; none are based on evidence.

## North Star Metric

**PENDING — not yet defined.** No north star metric is adopted.

## MVP Metrics

Each metric below includes its definition, measurement method, proposed target (or PENDING), and current value (NOT MEASURED).

### 1. Landing page visits

| Field | Value |
| --- | --- |
| Definition | Page views or sessions of the public landing page (the calculator entry route) from external visitors, excluding internal, development, preview, and automated bot traffic where filtering is available. Sessions are preferred; where session tracking is unavailable, page views may be used, with the difference documented. |
| Measurement method | A page-view event fired on the landing page route through a product analytics tool (PostHog, Mixpanel, or an equivalent; not yet selected or installed), with bot and internal-traffic filtering. No tracking script is currently present. |
| Proposed target | PENDING |
| Current value | NOT MEASURED |

### 2. Workload calculation completion rate

| Field | Value |
| --- | --- |
| Definition | Share of calculation submissions that reach a successfully generated and rendered result, out of all calculation submissions. Counted per submission/request, not per user. Failed submissions — invalid input, engine errors, timeouts — remain in the denominator and count as not completed. |
| Measurement method | A submit event (denominator) and a successful-result event (numerator) once the calculation API and results view exist, plus failure events with a reason. Not instrumented; no calculation endpoint or results view is implemented. |
| Proposed target | PENDING |
| Current value | NOT MEASURED |

### 3. Workload lines per calculation

| Field | Value |
| --- | --- |
| Definition | Average number of workload lines (workload entries) submitted per calculation, with the distribution across calculations (minimum, median, maximum). A calculation may contain one or more workload lines; a calculation with zero valid lines is not counted as a completed calculation. |
| Measurement method | Count of entries in the submitted workload array per calculation request, aggregated by period. Requires the calculation API and input model, which are planned and not implemented. |
| Proposed target | PENDING |
| Current value | NOT MEASURED |

### 4. AI intake usage and structured-output validation success rate

#### 4a. AI intake usage

| Field | Value |
| --- | --- |
| Definition | Number and share of calculation attempts in which optional AI natural-language intake was used, regardless of whether the response was validated or the user later edited it or fell back to manual entry. Distinguishes AI-assisted submissions from manual-only submissions. |
| Measurement method | An event when the AI intake convert action is invoked, with outcome; share = AI-used submissions / total submissions. Depends on the AI intake proxy and a server-side LLM call, neither of which is implemented. |
| Proposed target | PENDING |
| Current value | NOT MEASURED |

#### 4b. Structured-output validation success rate

| Field | Value |
| --- | --- |
| Definition | Share of AI intake responses that pass structured-output (schema) validation and can be used as a starting point for user review, out of all AI intake responses received. Responses with malformed JSON, invalid enums, out-of-range values, or missing required fields count as failures and should trigger the manual fallback. |
| Measurement method | A validation-result event per AI response (valid or invalid, with reason category) using the planned schema validation; rate = valid responses / total responses. The schema and validation path are planned and not implemented. |
| Proposed target | PENDING |
| Current value | NOT MEASURED |

### 5. Manual fallback usage

Manual usage is counted as two separate measures, so that user-selected manual entry is not conflated with a fallback from a failed AI attempt.

#### 5a. Manual-entry usage rate

| Field | Value |
| --- | --- |
| Definition | Share of all calculation submissions that are built and submitted through the manual workload entry form, regardless of the reason (preference, AI unavailability, AI validation failure, AI budget exhaustion, or any other reason). A submission is attributed to manual entry only when the calculation was constructed and submitted from the manual workload entry form. AI-assisted submissions where the AI result was accepted without manual re-entry are not counted in this numerator, even though they remain in the denominator (all calculation submissions). If AI intake was attempted but the user discarded the result and submitted manually, the submission counts in both 5a and 5b, because it is a manual submission and an AI fallback. |
| Measurement method | Count of submissions submitted through manual entry / all calculation submissions. Requires the calculation submission events and the entry-source attribution, which are planned and not implemented. |
| Proposed target | PENDING |
| Current value | NOT MEASURED |

#### 5b. AI fallback rate

| Field | Value |
| --- | --- |
| Definition | Share of submissions where AI intake was attempted (the convert action was invoked) and the calculation was then completed through manual entry because AI intake was unavailable, the response failed structured-output validation, the AI budget was exhausted, or the user chose to abandon AI intake and enter workloads manually. The denominator is limited to submissions where AI was attempted; submissions where AI was never attempted are excluded, and manual-only submissions are not counted as a fallback. |
| Measurement method | Count of submissions with an AI attempt that ended in manual entry with an AI-fallback reason / all submissions where AI was attempted. Requires AI attempt, outcome, and manual-submission attribution, which are planned and not implemented. |
| Proposed target | PENDING |
| Current value | NOT MEASURED |

Manual entry must remain functional when AI is unavailable or its budget is exhausted; this is a planned behavior, not yet implemented.

### 6. Results generated

| Field | Value |
| --- | --- |
| Definition | Number of calculations that produce a complete result set — current spend, optimized spend, savings, and per-workload breakdown — and render it to the user. A submission that fails, times out, or returns an unusable result does not generate results. |
| Measurement method | A result-generated event per successful calculation, with a result identifier; the counting basis (requests vs unique users) is to be fixed when the results view exists. No results feature or event is implemented. |
| Proposed target | PENDING |
| Current value | NOT MEASURED |

### 7. Lead capture conversion rate

| Field | Value |
| --- | --- |
| Definition | Successful lead submissions / unique result views eligible for lead capture. The denominator is one consistent population: unique result views (a distinct view of a result or shareable report page where lead capture is offered), not result events and not distinct users. A view that is not eligible for lead capture is excluded from the denominator; multiple submissions by the same user count separately in the numerator, so the numerator can exceed the number of users. Lead capture is a planned backend feature; no form, endpoint, or storage exists. |
| Measurement method | An event on lead-form submission (success) and on eligible result views; the rate is computed in a planned analytics or BI layer. Captured lead data is kept separate from public report content, which excludes email and company information. Not instrumented. |
| Proposed target | PENDING |
| Current value | NOT MEASURED |

### 8. Shareable reports created

| Field | Value |
| --- | --- |
| Definition | Number of public, read-only shareable report pages generated from a calculation, each with a unique UUID link, containing cost results and excluding email and company information. Counts reports created, not visitors or shares. |
| Measurement method | A report-created event per generated report with its report identifier, aggregated over a period. The public report route and generation logic are planned and not implemented. |
| Proposed target | PENDING |
| Current value | NOT MEASURED |

### 9. Cost calculation errors

| Field | Value |
| --- | --- |
| Definition | Count of unexpected, unhandled errors in the cost calculation path — engine exceptions, API 5xx responses, timeouts, or results that cannot be rendered — that prevent a result for a submission. Expected input-validation rejections are not counted as calculation errors; they are separate validation failures if instrumented. |
| Measurement method | Error tracking (Sentry or equivalent; not configured) plus API error events with error class and endpoint; rate = calculation errors / calculation submissions. Error classification and thresholds are to be defined when the API exists. Not instrumented. |
| Proposed target | 0 unexpected calculation errors in production (proposed; not achieved and not measured) |
| Current value | NOT MEASURED |

### 10. Page performance and accessibility

| Field | Value |
| --- | --- |
| Definition | Two parts. (a) Page performance: Core Web Vitals — LCP, INP, and CLS — at p75 for the landing and calculation pages, measured in the field where possible. (b) Accessibility: conformance with WCAG 2.2 AA, including automated audit findings and manual checks for keyboard navigation, screen reader use, contrast, and focus. |
| Measurement method | Real-user and lab performance monitoring (Vercel Analytics, Next.js Speed Insights, or the web-vitals library; not installed or configured) for LCP/INP/CLS; automated accessibility testing (for example, axe) and a manual audit (neither configured). Targets are proposed standards, not achieved results. |
| Proposed target | LCP < 2.5s, INP < 200ms, and CLS < 0.1 at p75 (mobile and desktop where applicable); WCAG 2.2 AA conformance with no critical or serious automated accessibility violations. |
| Current value | NOT MEASURED |

## Out-of-Scope Metrics (Not Tracked)

| Metric or concept | Why it is out of MVP scope | Status |
| --- | --- | --- |
| Provider account connections | The MVP uses a local, versioned pricing catalog; users do not link provider accounts. No provider authentication or account linking is part of the MVP. | Removed — not tracked |
| Alerts | No alert rules, thresholds, or notifications are part of the MVP. | Removed — not tracked |
| Anomaly detection | There is no usage data to analyze and no spend-spike detection in the MVP. | Removed — not tracked |
| Applying recommendations | The MVP calculates and presents recommendations; it does not apply or execute changes with providers. Recommendation "apply" actions are not tracked. | Removed — not tracked |
| Live provider sync | There are no live provider API calls or usage ingestion; pricing is local and manually verified. | Removed — not tracked |
| Background sync jobs | No provider sync pipeline or background jobs exist or are planned for the MVP. | Removed — not tracked |

Note: optimization recommendations themselves are part of the planned results (see ARCHITECTURE.md), but applying them is not. Other pre-launch business metrics (for example, signups, MRR/ARR, CAC, and retention cohorts) are also not tracked during MVP development; they would be defined only if and when the product launches.

## Instrumentation Status

All analytics and instrumentation are **PLANNED / NOT IMPLEMENTED**.

| Capability | Status | Notes |
| --- | --- | --- |
| Product and event analytics | PLANNED / NOT IMPLEMENTED | No analytics SDK or vendor has been selected or installed; no events are captured |
| Error tracking | PLANNED / NOT IMPLEMENTED | No error-monitoring service is configured |
| Performance and real-user monitoring | PLANNED / NOT IMPLEMENTED | No Web Vitals or real-user monitoring is configured |
| Accessibility auditing | PLANNED / NOT IMPLEMENTED | No automated or manual accessibility pipeline is configured |
| Dashboards and business intelligence | PLANNED / NOT IMPLEMENTED | No analytics or BI dashboard is connected |

The project dependencies contain no analytics, error-monitoring, or performance-monitoring packages, and no analytics or telemetry endpoints have been implemented. Consequently, none of the metrics above can currently produce a value.

## Reporting Cadence (Planned)

| Report | Frequency | Audience | Status |
| --- | --- | --- | --- |
| MVP metrics snapshot | Daily, once instrumentation exists | Team | PLANNED — not produced |
| Weekly MVP review | Weekly, once instrumentation exists | PM/Eng | PLANNED — not produced |
| Monthly review | Monthly | Leadership | PLANNED — not produced |

## Document Status

Last updated: December 20, 2026.

This document describes the planned MVP. No feature, metric, or instrumentation is implemented. NOT MEASURED means no data has been collected. PENDING means a target has not been set. Any proposed target is a design proposal, not an achieved or committed result.