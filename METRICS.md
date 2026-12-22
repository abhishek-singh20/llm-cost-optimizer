# Metrics & KPIs

## Overview

This document defines the product metrics and KPIs for the LLM Cost Optimizer MVP.

The application is implemented and publicly deployed. Core workload calculation, pricing lookup, batch and caching scenarios, report generation, and lead capture are available.

However, product analytics and event instrumentation have not yet been implemented. Therefore, all metric values remain **NOT MEASURED** unless supported by actual collected data.

### Current Product Scope

- Public calculator page.
- Manual workload entry.
- Multiple workload calculations.
- Cost estimates and optimization scenarios.
- Report generation and retrieval.
- Email lead capture.

### Analytics Status

- Product analytics: Not implemented.
- Event tracking: Not implemented.
- Error monitoring: Not implemented.
- Performance monitoring: Not implemented.
- Accessibility audit pipeline: Not implemented.

No traffic, conversion, customer savings, or performance figures are claimed.

## North Star Metric

**Status: PENDING**

A North Star Metric has not yet been formally selected. A possible future metric is the number of successfully generated workload reports per week.

This is a proposal, not a measured result.

## MVP Metrics

All metrics below currently have the value **NOT MEASURED** because analytics instrumentation is not configured.

### 1. Landing Page Visits

- **Definition:** Number of visits to the public calculator page.
- **Measurement method:** Requires an analytics tool and page-view tracking.
- **Current value:** NOT MEASURED.
- **Target:** PENDING.
- **Status:** Analytics tracking not implemented.

### 2. Workload Calculation Completion

- **Definition:** Percentage of started workload calculations that successfully produce results.
- **Measurement method:** Requires calculation-started and calculation-completed events.
- **Current value:** NOT MEASURED.
- **Target:** PENDING.
- **Status:** Calculation functionality implemented; analytics events not implemented.

### 3. Workloads per Calculation

- **Definition:** Average number of workload entries included in a calculation.
- **Measurement method:** Requires workload count tracking for each calculation.
- **Current value:** NOT MEASURED.
- **Target:** PENDING.
- **Status:** Multiple workload calculations are supported; analytics tracking is not implemented.

### 4. Results Generated

- **Definition:** Number of successful cost calculation results generated.
- **Measurement method:** Requires a result-generated analytics event.
- **Current value:** NOT MEASURED.
- **Target:** PENDING.
- **Status:** Results functionality implemented; event tracking not implemented.

### 5. Lead Capture

- **Definition:** Number of users who submit their name and email with the required consent.
- **Measurement method:** Requires lead submission analytics and verified database reporting.
- **Current value:** NOT MEASURED.
- **Target:** PENDING.
- **Status:** Lead capture form and API implemented; analytics tracking not implemented.

### 6. Lead Conversion Rate

- **Definition:** Percentage of eligible users who submit the lead capture form.
- **Measurement method:** Requires tracking eligible users and successful lead submissions.
- **Current value:** NOT MEASURED.
- **Target:** PENDING.
- **Status:** Lead capture is implemented; conversion analytics are not implemented.

### 7. Reports Generated

- **Definition:** Number of successfully generated workload cost reports.
- **Measurement method:** Requires tracking successful report creation events.
- **Current value:** NOT MEASURED.
- **Target:** PENDING.
- **Status:** Report generation and retrieval are implemented; analytics events are not implemented.

### 8. Cost Calculation Errors

- **Definition:** Number and percentage of failed cost calculation requests.
- **Measurement method:** Requires error logging and monitoring.
- **Current value:** NOT MEASURED.
- **Target:** PENDING.
- **Status:** Calculation API is implemented; dedicated error monitoring is not configured.

### 9. AI Intake Usage

- **Definition:** Number of users who use natural-language input to create workload configurations.
- **Measurement method:** Requires AI intake functionality and usage event tracking.
- **Current value:** NOT APPLICABLE.
- **Target:** PENDING.
- **Status:** AI intake is planned but not implemented.

### 10. Manual Input Usage

- **Definition:** Number of users who configure workloads through the manual form.
- **Measurement method:** Requires manual-input usage event tracking.
- **Current value:** NOT MEASURED.
- **Target:** PENDING.
- **Status:** Manual workload entry is implemented; usage analytics are not implemented.

### 11. Page Performance

- **Definition:** Measures page loading and responsiveness using metrics such as Largest Contentful Paint (LCP), Interaction to Next Paint (INP), and Cumulative Layout Shift (CLS).
- **Measurement method:** Requires Web Vitals collection and performance monitoring.
- **Current value:** NOT MEASURED.
- **Target:** PENDING.
- **Status:** Performance monitoring is not configured.

### 12. Accessibility

- **Definition:** Measures how well the application follows accessibility standards.
- **Measurement method:** Requires automated accessibility testing and manual review.
- **Current value:** NOT MEASURED.
- **Target:** PENDING.
- **Status:** No formal accessibility audit has been completed.

## Out of Scope for the Current MVP

The following capabilities are not currently implemented:

- Live provider usage synchronization.
- Real-time cost monitoring.
- Budget alerts and anomaly detection.
- Automatic application of optimization recommendations.
- Background usage synchronization.
- Advanced model downgrade and request routing recommendations.
- Committed-capacity optimization.

These capabilities should not be treated as current product features or measured KPIs.

## Instrumentation Status

| Instrumentation | Status |
|---|---|
| Analytics provider | Not configured |
| Page-view tracking | Not implemented |
| Calculation events | Not implemented |
| Lead conversion events | Not implemented |
| Report generation events | Not implemented |
| Error monitoring | Not configured |
| Web Vitals monitoring | Not configured |
| Analytics dashboard | Not configured |

## Reporting Cadence

A reporting cadence has not been established because analytics data collection is not yet available.

After instrumentation is implemented, metrics can be reviewed weekly and summarized monthly.

## Document Status

This document defines proposed KPIs and their measurement requirements. Core MVP functionality is implemented and deployed, but analytics instrumentation is pending.

All metric values remain **NOT MEASURED** until reliable tracking and data collection are implemented.
