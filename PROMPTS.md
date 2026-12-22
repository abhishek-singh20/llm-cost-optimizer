# Prompt Engineering Reference

## Overview

This document defines the prompt engineering approach for the optional AI-assisted natural-language workload intake feature in the LLM Cost Optimizer. **No prompts have been implemented yet — this is a planned reference document.** The application uses AI **only** for optional natural-language workload intake. AI is **not** used for cost analysis, optimization recommendations, anomaly detection, usage explanations, or report generation.

---

## System Prompt (Planned)

### Purpose
Convert a user's plain-English description of LLM usage into structured workload entries for the cost optimizer.

### System Prompt Template (Planned)

```
You are a workload parser for an LLM cost optimization tool. Convert the user's plain-English description of their LLM usage into structured workload entries.

Extract the following fields for each workload described:
- provider: string (e.g., "openai", "anthropic", "google", "mistral", "deepseek", "groq")
- model: string (specific model identifier, e.g., "gpt-6.3-astra", "claude-opus-5-5")
- monthlyRequests: number (non-negative integer)
- avgInputTokens: number (non-negative integer)
- avgOutputTokens: number (non-negative integer)
- taskType: "Chat" | "Classification / Extraction" | "Summarization" | "Code Generation" | "RAG / Q&A" | "Agentic / Multi-step"
- qualityRequirement: "Must stay frontier" | "Good enough is fine" | "Cheapest that works"
- repeatedPrefixSharePct: number (0-100, percentage of repeated prefix for prompt caching)
- batchEligiblePct: number (0-100, percentage of requests that can wait up to 24 hours)

Rules:
- Return a JSON object with a "workloads" array containing one entry per workload described.
- Provider values must use lowercase IDs: "openai", "anthropic", "google", "mistral", "deepseek", or "groq".
- Map these IDs to the application's supported ProviderName values before using the pricing engine.
- A valid provider does not guarantee that the supplied model ID is valid.
- If the user describes multiple distinct workloads, create multiple entries.
- Do NOT invent missing values. For any field where the user's description does not provide enough information, return null.
- Do NOT calculate costs or savings.
- Do NOT recommend models or optimization strategies.
- Do NOT include any fields not listed above.
- If the user provides no actionable workload information, return {"workloads": []}.
```

---

## Structured Output Contract (Planned)

### JSON Response Schema

```json
{
  "workloads": [
    {
      "provider": "string | null",
      "model": "string | null",
      "monthlyRequests": "number | null",
      "avgInputTokens": "number | null",
      "avgOutputTokens": "number | null",
      "taskType": "\"Chat\" | \"Classification / Extraction\" | \"Summarization\" | \"Code Generation\" | \"RAG / Q&A\" | \"Agentic / Multi-step\" | null",
      "qualityRequirement": "\"Must stay frontier\" | \"Good enough is fine\" | \"Cheapest that works\" | null",
      "repeatedPrefixSharePct": "number (0-100) | null",
      "batchEligiblePct": "number (0-100) | null"
    }
  ]
}
```

### Field Constraints

| Field | Type | Constraints |
|-------|------|-------------|
| provider | string | Must be a known provider ID if present |
| model | string | Must be a known model ID if present |
| monthlyRequests | integer | ≥ 0 |
| avgInputTokens | integer | ≥ 0 |
| avgOutputTokens | integer | ≥ 0 |
| taskType | enum | One of: "Chat", "Classification / Extraction", "Summarization", "Code Generation", "RAG / Q&A", "Agentic / Multi-step" |
| qualityRequirement | enum | One of: "Must stay frontier", "Good enough is fine", "Cheapest that works" |
| repeatedPrefixSharePct | number | 0–100 (percentage) |
| batchEligiblePct | number | 0–100 (percentage of requests that can wait up to 24 hours) |

### Example Output (Planned)

```json
{
  "workloads": [
    {
      "provider": "openai",
      "model": "gpt-6.3-astra",
      "monthlyRequests": 100000,
      "avgInputTokens": 2000,
      "avgOutputTokens": 500,
      "taskType": "Code Generation",
      "qualityRequirement": "Must stay frontier",
      "repeatedPrefixSharePct": 30,
      "batchEligiblePct": 0
    },
    {
      "provider": "anthropic",
      "model": "claude-sonnet-5-5",
      "monthlyRequests": 50000,
      "avgInputTokens": 1500,
      "avgOutputTokens": 800,
      "taskType": "RAG / Q&A",
      "qualityRequirement": "Good enough is fine",
      "repeatedPrefixSharePct": 60,
      "batchEligiblePct": 80
    }
  ]
}
```

---

## Validation (Planned)

### Schema Validation
- The AI response will be validated using a Zod schema (or equivalent) before entering the cost engine.
- The schema enforces:
  - Required top-level "workloads" array
  - Each workload entry has all required fields
  - Enum values match exactly the allowed task types and quality requirements
  - Numeric fields are non-negative and within bounds (0-100 for percentages)
  - No extra fields are present

### Invalid Response Handling
- Invalid JSON → rejected with clear error
- Schema validation failure → rejected with field-specific error messages
- Hallucinated fields (not in schema) → rejected
- Invalid enum values → rejected with valid options listed
- Out-of-bounds numeric values → rejected with bounds

### User Review
- After successful parsing, the user must be able to review and edit all inferred values in the UI before triggering the cost calculation.
- Null fields must be clearly indicated and editable.
- User must confirm or correct each workload before calculation proceeds.

---

## Failure Handling (Planned)

| Failure Mode | Behavior |
|--------------|----------|
| AI service unavailable | Return clear error; show manual workload entry form |
| AI rate limited | Return clear error with retry guidance; show manual workload entry form |
| Malformed JSON response | Log error; return user-friendly error; show manual entry |
| Schema validation failure | Log validation errors; return field-specific errors; show manual entry with inferred values pre-filled where valid |
| AI API key not configured | Skip AI intake silently; show manual workload entry form |

**Critical:** Manual workload entry must work completely without an AI API key. The AI intake is purely optional convenience.

---

## Prompt Testing (Planned)

| Test Case | Description | Expected Result |
|-----------|-------------|-----------------|
| Valid single workload | User describes one complete workload | Valid JSON with one workload entry, all fields populated |
| Multiple workloads | User describes multiple distinct workloads | Valid JSON with multiple workload entries |
| Missing information | User omits model, tokens, or other fields | Valid JSON with null for missing fields |
| Invalid values | User provides negative numbers or >100% | Validation error with specific field errors |
| Malformed JSON | AI returns non-JSON or truncated response | Clear error; manual entry fallback |
| Hallucinated fields | AI includes fields not in schema | Validation rejects extra fields |
| Multiple workloads with mixed completeness | Some workloads complete, others partial | Valid JSON with nulls where appropriate |
| No actionable workload | User says "I use LLMs" without specifics | `{"workloads": []}` |
| Boundary percentages | User says "100% batch eligible" or "0% repeated prefix" | Valid 0 or 100 values accepted |
| Quality requirement variants | "frontier", "cheapest", "good enough" mapped correctly | Exact enum values in output |

**Status:** All tests are **planned** — not implemented.

---

## Security (Planned)

- **Server-side only:** All AI API calls made from server (Next.js API route / server action). Client never contacts AI provider directly.
- **API key protection:** AI provider API key stored in server environment variables only. Never exposed to client or logged.
- **Input length limits:** Enforce maximum input character/token limit on user description before sending to AI.
- **Rate limits:** Per-IP and per-session rate limits on `/api/ai-intake` endpoint.
- **No PII in AI requests:** Do not send user email, company name, or other PII to the AI model. Only the workload description text is sent.
- **Input sanitization:** Sanitize user input to prevent prompt injection attempts.
- **Response validation:** Validate AI response structure before any further processing.

---

## Removed / Not Applicable

The following prompt categories are **not part of this project** and have been removed:
- Cost analysis assistant
- Optimization recommendation
- Usage explanation
- Anomaly detection alerts
- Usage pattern classification
- Cost anomaly detection
- Report generation
- A/B testing framework
- Background AI workflows

---

*All prompts, schemas, and tests documented here are **planned** — not implemented. This document will be updated as implementation progresses.*
