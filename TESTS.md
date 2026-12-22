# Testing Documentation

## Testing Setup

The project uses Vitest for automated unit and API tests.

- Test framework: Vitest 4.1.12
- Test command: `npm test`
```
- Test files directory: `tests/`

## Current Test Coverage

The project currently contains 19 automated tests across three test files.

| Test File | Number of Tests | Coverage |
|---|---:|---|
| `cost-engine.test.ts` | 7 | Cost calculations, batch processing, caching, and input validation |
| `pricing.test.ts` | 7 | Pricing catalog validation, model lookup, provider filtering, and pricing verification status |
| `leads-api.test.ts` | 5 | Lead creation, email validation, consent, duplicate submissions, and honeypot handling |

**Total: 19 automated tests**
## Verified Test Cases

### 1. Cost Engine Tests

Seven tests verify:

1. Monthly and annual base cost calculations.
2. Rejection of negative workload values.
3. Handling of unknown models.
4. Batch processing savings calculations.
5. Cache token limits against repeated-prefix allowance.
6. Cache read and write savings calculations.
7. Retention window validation when cache writes are used.

### 2. Pricing Tests

Seven tests verify:

1. Existing pricing catalog validation.
2. Lookup of a verified OpenAI model.
3. Handling of unknown models.
4. Provider-specific pricing records.
5. Separation of verified and unverified pricing.
6. Duplicate model record detection.
7. Model options for supported providers.

### 3. Lead API Tests

Five tests verify:

1. Valid lead creation.
2. Invalid email rejection.
3. Missing consent rejection.
4. Duplicate email rejection.
5. Honeypot submissions are accepted without inserting a lead.
## Test Execution

Run all automated tests from the project root:

```bash
npm test
```

The latest recorded test run completed successfully:

- Test files: 3 passed.
- Tests: 19 passed.
- Failed tests: 0.

## Additional Verification

The following project checks have also passed:

- TypeScript: `npx tsc --noEmit`
- ESLint: `npm run lint`
- Production build: `npm run build`

## Pending Test Coverage

The following areas do not yet have dedicated automated tests:

- Reports API validation and report generation.
- AI-assisted natural-language intake.
- Advanced model downgrade and routing recommendations.
- End-to-end browser workflows.
- Production security and rate-limiting behavior.

These are pending items, not completed test coverage.

---

*This document describes the tests currently implemented in the project. Update it whenever test coverage changes.*
