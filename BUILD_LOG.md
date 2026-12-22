# Build Log

## December 18, 2026 — Initial Setup (Windows)

| Task | Status | Notes |
|------|--------|-------|
| Initialize Next.js 16.5.3 project | Done | App Router and TypeScript |
| Install React 19.3.1 | Done | Project dependency |
| Configure TypeScript | Done | Strict mode |
| Integrate Tailwind CSS 4.3.3 | Done | Initial project setup |
| Configure ESLint | Done | Next.js configuration |
| Install dependencies | Done | npm install |
| Production build | Passed | Final production build verified in WSL2 on Dec 22; Windows encountered an SWC Code Integrity issue |

## December 19, 2026 — WSL2 Setup

| Task | Status | Notes |
|------|--------|-------|
| Verify Node.js v24.24.0 | Done | Ubuntu WSL2 |
| Verify npm 11.21.3 | Done | Ubuntu WSL2 |
| Verify Git 2.53.0 | Done | Ubuntu WSL2 |
| Install dependencies using npm ci | Done | Reproducible installation |
| Initialize Git repository | Done | Main branch |
| Verify ESLint | Passed | npm run lint |

## December 20–21, 2026 — Core MVP Implementation

| Task | Status | Notes |
|------|--------|-------|
| Workload input form | Done | Multiple workloads supported |
| Provider and model catalog | Done | Supported pricing catalog |
| Deterministic cost engine | Done | Local pricing data |
| Batch processing scenario | Done | Eligibility-based estimates |
| Prompt caching scenario | Done | Cache savings estimates |
| Results dashboard | Done | Cost and savings breakdown |
| Lead capture UI and API | Done | Validation and database integration |
| UUID-based report generation | Done | Report snapshots stored in PostgreSQL |
| Public report retrieval | Done | Report pages use UUID identifiers |
| Automated tests | Passed | 19 tests across 3 test files |

## December 22, 2026 — Verification and Deployment

| Task | Status | Notes |
|------|--------|-------|
| TypeScript type checking | Passed | npx tsc --noEmit |
| ESLint | Passed | npm run lint |
| Automated tests | Passed | npm test — 19 tests |
| Production build | Passed | npm run build |
| GitHub repository push | Done | Main branch |
| Vercel production deployment | Done | Public deployment |
| Production workload report test | Passed | Report generated successfully |
| Report refresh/retrieval test | Passed | Saved report remained accessible |
| Lead submission UI test | Passed | Success confirmation displayed; production database row not independently verified |

## Remaining Work

- [ ] AI-assisted natural-language workload intake
- [ ] Advanced model downgrade and request-routing recommendations
- [ ] Committed-capacity optimization, subject to verified provider terms
- [ ] Public report access-control and privacy review
- [ ] API rate limiting and request body size limits
- [ ] Dedicated Reports API tests
- [ ] CI/CD pipeline
- [ ] Final security review

## Notes

- The application provides workload-based cost estimates, not real-time API usage monitoring.
- AI-assisted intake is planned; the current calculator uses manual workload entry.
- Production deployment and basic user flows have been tested. Further security and privacy review remains necessary.
- Pricing estimates must use verified provider pricing sources only.
