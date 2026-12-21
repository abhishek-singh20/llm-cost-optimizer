# Architecture Document

## System Overview

This document describes the planned architectural design of the LLM Cost Optimizer — a workload-based cost optimization calculator. **Implementation has not started; this document reflects the planned design.**

## High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        Client (Browser)                      │
│  ┌─────────────────┐  ┌─────────────────┐                   │
│  │ Workload Input  │  │  AI Intake      │  (optional)       │
│  │ Form + Tables   │  │  (NL → JSON)    │                   │
│  └────────┬────────┘  └────────┬────────┘                   │
└───────────┼────────────────────┼────────────────────────────┘
            │                    │
            ▼                    ▼
┌─────────────────────────────────────────────────────────────┐
│                    Next.js Application (App Router)          │
│  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────┐  │
│  │  API Routes     │  │  Server Actions │  │  Server     │  │
│  │  /api/calculate │  │  (persist,     │  │  Components │  │
│  │  /api/reports   │  │   lead capture) │  │  (results)  │  │
│  └────────┬────────┘  └────────┬────────┘  └─────────────┘  │
└───────────┼────────────────────┼────────────────────────────┘
            │                    │
     ┌──────┴──────┐      ┌─────┴─────┐
     ▼             ▼      ▼           ▼
┌─────────┐  ┌────────────┐  ┌──────────────┐
│ Pricing │  │  Cost      │  │  Backend     │
│ Database│  │  Engine    │  │  Services    │
│ (local) │  │ (determin- │  │ (leads, DB,  │
│         │  │  istic)    │  │  rate limit, │
│         │  │            │  │  reports)    │
└─────────┘  └────────────┘  └──────────────┘
```

## Technology Choices

| Layer | Choice | Rationale |
|-------|--------|-----------|
| Framework | Next.js 16 (App Router) | Server components, API routes, server actions |
| Language | TypeScript | Type safety for calculations, API contracts |
| Styling | Tailwind CSS | Rapid UI, consistent design system |
| State | React Server Components + Client Components | Minimal client bundle, server-rendered results |
| Data Fetching | Server Actions + API Routes | Secure mutations, caching control |
| Database | TBD (PostgreSQL/SQLite) | Persistence for workloads, leads, reports |
| AI Intake | LLM API (server-side only) | Natural language → structured workload JSON |

## Component Architecture

### Server Components (Default)
- Landing page, calculator layout
- Results display (current spend, optimized spend, savings, breakdown)
- Public shareable report pages

### Client Components (Interactive)
- Workload input form (add/edit/remove workloads)
- Workload table with inline validation
- AI Intake textarea + "Convert" button
- Model/tier selectors, token inputs, checkboxes

## User Input Model (Planned)

Each workload entry captures:
- **Provider**: OpenAI, Anthropic, Google, etc.
- **Model**: Specific model identifier
- **Requests/month**: Integer
- **Avg input tokens**: Integer
- **Avg output tokens**: Integer
- **Task type**: Chat | Classification / Extraction | Summarization | Code Generation | RAG / Q&A | Agentic / Multi-step
- **Quality requirement**: Must stay frontier | Good enough is fine | Cheapest that works
- **Repeated-prefix share**: % (for prompt caching eligibility)
- **Batch-eligible %**: % of requests that can wait up to 24 hours

AI Intake accepts free-text description and returns the same structured fields for review/edit.

## Cost Engine (Planned)

### Pricing Database
- Local JSON/DB file with per-model pricing (input, output, cache read, batch)
- Versioned, manually updated from provider pricing pages
- No live API calls to providers for pricing
- Source-verified; no live provider usage ingestion or real-time API monitoring

### Calculation Pipeline (Deterministic)
```
Workload[] → Token Totals → Tiered Pricing Lookup
    → Base Cost
    → Optimization Passes:
       1. Model Downgrade (quality-aware tier substitution)
       2. Prompt Caching (repeated-prefix share × cache price)
       3. Batch Processing (batch-eligible % × batch price)
       4. Request Routing (cheapest provider for compatible models)
       5. Committed Capacity (only when official pricing, eligibility, and applicable terms are verified; no invented thresholds or discounts)
    → Optimized Cost
    → Savings = Base - Optimized (no double-counting: passes apply sequentially to residual)
```

**Optimization calculations are deterministic. AI is used only for optional natural-language workload intake. Manual input works without AI.**

### Output Schema
- Current monthly spend
- Optimized monthly spend
- Annual savings projection
- Per-workload breakdown (before/after each optimization)
- Ranked optimization recommendations with rationale

## Backend Services (Planned)

| Service | Responsibility |
|---------|----------------|
| Lead Capture | Store email + workload summary for follow-up |
| Persistence | Save workload configurations, calculation results (multiple workload lines, persistence across reloads) |
| Rate Limiting | Per-IP limits on `/api/calculate` and AI Intake |
| Public Reports | Generate shareable, read-only result pages with UUID; exclude email and company information |
| AI Intake Proxy | Server-side LLM call; API key never leaves server |

## Security Considerations

- All provider API keys (for AI Intake only) stored in server env vars
- No user-provided API keys accepted
- Input validation on all workload fields (Zod schemas)
- Rate limiting on calculation and AI endpoints
- CSRF protection via Next.js defaults
- Public reports are read-only, no PII exposure (email and company information excluded)

## Scalability Notes

**PENDING:** Define caching for pricing lookups, database connection pooling, rate limit storage (Redis vs in-memory), CDN for static assets.

## Deployment Architecture

**PENDING:** Target platform (Vercel), environment variables, database provisioning, preview deployments. Database and deployment choices marked TBD where not selected.

---

*This document describes the planned architecture. No implementation exists yet. No feature is implemented. Architecture decisions will evolve as implementation progresses.*