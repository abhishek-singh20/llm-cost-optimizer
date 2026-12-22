# Architecture Document

## System Overview

LLM Cost Optimizer is a workload-based LLM cost analysis application. Users enter workload details and receive deterministic monthly and annual cost estimates, including batch processing and prompt caching scenarios.

The application uses Next.js App Router, Neon PostgreSQL for persistent storage, and Vercel for production deployment.

This is not a real-time API monitoring or live usage tracking platform.

## Technology Stack

| Layer | Technology | Status |
|-------|------------|--------|
| Framework | Next.js 16 App Router | Implemented |
| Language | TypeScript | Implemented |
| UI | React 19 | Implemented |
| Styling | Tailwind CSS 4 | Implemented |
| Validation | Zod | Implemented |
| Database | Neon PostgreSQL | Implemented |
| Deployment | Vercel | Deployed |
| Testing | Vitest | Implemented |

## Application Components

### Client-Side Components

- Workload input form with multiple workload support.
- Provider and model selection.
- Request volume and token inputs.
- Task type and quality requirement selection.
- Cost results and savings breakdown.
- Lead capture form with consent and validation feedback.

### API Routes

- `POST /api/leads`: validates and stores lead submissions.
- `POST /api/reports`: validates workloads, calculates cost scenarios, and stores report snapshots.
- `GET /report/[id]`: retrieves and displays a saved report using its UUID.

## User Input Model

Each workload can include:

- Provider and model
- Monthly request volume
- Average input tokens
- Average output tokens
- Task type
- Quality requirement
- Repeated-prefix percentage
- Batch-eligible percentage
- Cache-related inputs where applicable

The calculator supports multiple workloads in one report.

AI-assisted natural-language intake is not implemented. Users currently enter workload information manually.



## Cost Engine

### Pricing Catalog

- Uses local pricing data.
- Does not retrieve live provider usage or pricing through provider APIs.
- Pricing must be verified against official provider sources.
- Unverified pricing must not be presented as confirmed.

### Calculation Pipeline

Workload Inputs → Input Validation → Pricing Lookup → Base Cost Calculation

Optimization scenarios:
- Batch processing
- Prompt caching

The application calculates monthly and annual cost estimates and presents potential savings.

Cost calculations are deterministic. AI is not used to calculate costs or generate optimization results.

Advanced model downgrade, request routing, and committed-capacity recommendations remain planned work.

## Backend and Persistence

| Service | Responsibility | Status |
|---------|----------------|--------|
| Lead Capture API | Validate and store contact submissions | Implemented |
| Database | Persist leads and report snapshots | Implemented |
| Report Generation API | Calculate and save report data | Implemented |
| Public Report Retrieval | Retrieve reports by UUID | Implemented |
| AI Intake API | Convert natural language into workload data | Not implemented |
| API Rate Limiting | Limit abusive API requests | Pending |
| Request Body Limits | Restrict oversized requests | Pending |

Database access uses the server-side `DATABASE_URL` environment variable. Database credentials must never be exposed to the browser or committed to Git.
## Security Considerations

Implemented:
- Zod validation for lead and report API inputs.
- Server-side database access.
- Environment-based database credentials.
- Consent validation for lead submissions.
- Hidden honeypot field in lead capture.

Pending review:
- API rate limiting.
- Request body size limits.
- Public report access and privacy controls.
- Full production security review.

Public report URLs use UUID identifiers. UUID-based access should not be treated as a complete authorization or privacy mechanism.

## Testing

The project includes Vitest tests for:
- Cost engine calculations.
- Pricing data.
- Lead API validation and behavior.

Latest recorded verification:
- 19 automated tests passed.
- TypeScript type checking passed.
- ESLint passed.
- Production build passed.

Dedicated Reports API tests remain pending.

## Deployment Architecture

- Application hosting: Vercel.
- Database: Neon PostgreSQL.
- Database connection: `DATABASE_URL` configured as a server-side environment variable.
- Source control: GitHub.
- Production deployment: completed.

## Future Work

- AI-assisted natural-language workload intake.
- Advanced model downgrade and request-routing recommendations.
- Committed-capacity optimization based on verified provider terms.
- API rate limiting and request body size limits.
- Public report privacy and access-control review.
- Dedicated Reports API tests.
- CI/CD automation.
- Final security review.

---

*This document describes the current implemented MVP and clearly identifies planned capabilities. Architecture details may evolve as the product develops.*
