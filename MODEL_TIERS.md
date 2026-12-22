# Model Tiers

## Overview

This document defines the model tier categorization used in the LLM Cost Optimizer for grouping generative models by capability, cost, and recommended use cases. **Tier categories are provisional recommendations for cost optimization, not guaranteed quality rankings.** Models within the same tier may differ in specific capabilities (reasoning, coding, multilingual, etc.). Always validate model fit for your workload.

**Verification Date:** December 22, 2026
**Note:** Model availability can change. Refresh this catalog against official provider documentation before deployment.

**Model-ID Verification Summary:** 17 model IDs tracked. 13 verified. 4 unverified. Verification percentage: 76.5%.
**Pricing:** Some prices are verified in `PRICING_SOURCES.md`; other pricing remains PENDING.

---

## Generative Model Tiers

### OpenAI
**Source:** https://developers.openai.com/api/docs/models
**Verified:** December 19, 2026

| Tier | Models | Model-ID Status | Notes |
|------|--------|-----------------|-------|
| **Flagship / Premium** | `gpt-6.3-astra`, `gpt-6.2-sol` | ✅ Model ID Verified | Appear in official model documentation |
| **Mid-tier / Balanced** | `gpt-6-luna` | ✅ Model ID Verified | Appears in official model documentation |
| **Small / Economy** | — | ❓ UNVERIFIED | No economy model ID verified at source |

**Limitation:** OpenAI currently has two verified model-ID tiers. No verified small/economy model ID available.

---

### Anthropic
**Source:** https://platform.claude.com/docs/en/models/overview
**Verified:** December 19, 2026; status rechecked December 22, 2026

| Tier | Models | Model-ID Status | Notes |
|------|--------|-----------------|-------|
| **Flagship / Premium** | `claude-opus-5-5` | ✅ Model ID Verified | Active Legacy model |
| **Mid-tier / Balanced** | `claude-sonnet-5-5` | ✅ Model ID Verified | Active Legacy model |
| **Small / Economy** | `claude-haiku-5-5` | ✅ Model ID Verified | Appears in official model documentation |

---

### Google Gemini
**Source:** https://ai.google.dev/gemini-api/docs/models
**Verified:** December 19, 2026

| Tier | Models | Model-ID Status | Notes |
|------|--------|-----------------|-------|
| **Flagship / Premium** | — | ❓ UNVERIFIED | No flagship model ID verified at source |
| **Mid-tier / Balanced** | `gemini-3.8-flash` | ❓ UNVERIFIED | Model ID not confirmed in official docs |
| **Small / Economy** | `gemini-3.5-flash-lite` | ❓ UNVERIFIED | Model ID not confirmed in official docs |

**Limitation:** Both candidate Google model IDs are UNVERIFIED. No verified flagship model ID exists.

---

### Mistral
**Source:** https://docs.mistral.ai/models
**Verified:** December 19, 2026

| Tier | Models | Model-ID Status | Notes |
|------|--------|-----------------|-------|
| **Flagship / Premium** | `mistral-large-4-0` | ✅ Model ID Verified | Appears in official model documentation |
| **Mid-tier / Balanced** | `mistral-5-flash` | ✅ Model ID Verified | Appears in official model documentation |
| **Small / Economy** | `mistral-5-nano` | ✅ Model ID Verified | Appears in official model documentation |

---

### DeepSeek
**Source:** https://api-docs.deepseek.com/
**Verified:** December 19, 2026

| Tier | Models | Model-ID Status | Notes |
|------|--------|-----------------|-------|
| **Flagship / Premium** | `deepseek-v4-pro` | ✅ Model ID Verified | Appears in official pricing documentation |
| **Mid-tier / Balanced** | `deepseek-flash` | ✅ Model ID Verified | Appears in official pricing documentation |
| **Small / Economy** | — | ❓ UNVERIFIED | No economy model ID verified at source |

**Limitation:** DeepSeek currently has two verified model-ID tiers. No verified small/economy model ID available.

---

### Groq (Hosted Open-Weight Provider)
**Source:** https://console.groq.com/docs/models
**Verified:** December 19, 2026; status rechecked December 22, 2026

| Tier | Models | Model-ID Status | Notes |
|------|--------|-----------------|-------|
| **Flagship / Premium** | `openai/gpt-oss-120b` | ✅ Model ID Verified | Supported model |
| **Mid-tier / Balanced** | — | ❓ UNVERIFIED | No mid-tier model ID verified at source |
| **Small / Economy** | `openai/gpt-oss-20b` | ✅ Model ID Verified | Supported model |
| **Deprecated** | `llama-3.3-70b-versatile`, `llama-3.1-8b-instant` | ❌ Deprecated / shut down | Shutdown date: August 16, 2026 for free and developer tiers |

**Limitation:** Two Groq model IDs are verified and supported in this catalog. The two listed Llama IDs have been deprecated and shut down for free and developer tiers.

---

## Embedding Models (Separate from Generative Tiers)

| Provider | Source URL | Model-ID Status |
|----------|------------|-----------------|
| OpenAI | https://developers.openai.com/api/docs/models | ❓ UNVERIFIED |
| Google | https://ai.google.dev/gemini-api/docs/models | ❓ UNVERIFIED |
| Mistral | https://docs.mistral.ai/models | ❓ UNVERIFIED |
| Cohere | https://docs.cohere.com/docs/embedding | ❓ UNVERIFIED |
| Voyage AI | https://docs.voyageai.com/docs/embeddings | ❓ UNVERIFIED |

**Note:** Embedding model IDs, dimensions, and pricing were not verified on December 19, 2026. Confirm at each provider's documentation before use.

---

## Model Selection Guidance (Deterministic MVP)

| Requirement | Tier Filter | Notes |
|-------------|-------------|-------|
| Complex reasoning, agents, novel code | Flagship | Highest accuracy; validate on samples |
| General chat, summarization, classification, RAG | Mid-tier | Best cost/quality balance for most workloads |
| High-volume extraction, simple QA, classification | Small/Economy | Lowest cost; require quality validation |
| Latency-critical (real-time) | Small/Economy + Groq | Hardware acceleration on Groq (verify active models) |
| Long-context (>100K tokens) | Flagship (verify context windows per model) | Context windows vary by model |
| Multilingual (non-English heavy) | Flagship or verified multilingual embeddings | Coverage varies by model |
| Code generation / refactoring | Flagship or verified code-specialized mid-tier | Specialized training varies |

---

## Optimization Strategies (Current and Planned)

- **Tier downgrade** (Flagship → Mid-tier → Small) is a planned optimization; it is not implemented in the MVP. Validate with A/B testing before recommending migrations.
- **Prompt caching** applies when repeated-prefix share > 0% (support varies by provider/model).
- **Batch discounts** are applied only when verified in official provider/model documentation. OpenAI's documented 50% discount may be applied. Other providers' batch discounts remain PENDING.
- **Request routing** is a planned optimization and is not implemented in the MVP. Any future routing must compare compatible models and verified provider prices.
- **Committed-capacity discounts** are not modeled unless exact official rates and eligibility terms are verified. Currently these remain PENDING.
- Do not imply quality equivalence between models without empirical testing.

---

## Verification Status Summary

| Item | Status |
|------|--------|
| Model names & IDs (generative) | 17 model IDs tracked. 13 verified. 4 unverified. (76.5%) |
| OpenAI flagship/mid-tier | ✅ 2 flagship, 1 mid-tier Model IDs Verified; economy UNVERIFIED |
| Anthropic all three tiers | ✅ 3 Model IDs Verified |
| Google | ❓ 2 candidate model IDs tracked; both UNVERIFIED; no verified flagship |
| Mistral all three tiers | ✅ 3 Model IDs Verified |
| DeepSeek flagship/mid-tier | ✅ 2 Model IDs Verified; economy UNVERIFIED |
| Groq | ✅ 2 Model IDs verified; 2 Llama model IDs deprecated/shut down |
| Embedding models | No embedding model IDs currently tracked or verified |
| Pricing (input/output/cache/batch) | Partial — see `PRICING_SOURCES.md` for verified prices |
| Tier migration triggers | ⏳ PENDING — requires empirical validation |
| Quality equivalence within tier | ⚠️ NOT GUARANTEED — test per workload |

---

## Sources Used

Provider documentation URLs (verification status per above):
- OpenAI: https://developers.openai.com/api/docs/models
- Anthropic: https://platform.claude.com/docs/en/models/overview
- Google: https://ai.google.dev/gemini-api/docs/models
- Mistral: https://docs.mistral.ai/models
- DeepSeek: https://api-docs.deepseek.com/
- Groq: https://console.groq.com/docs/models

---

*This document reflects model-ID verification status as of December 22, 2026. Model catalogs change frequently. Confirm all model IDs, availability, and pricing at source URLs before production use. Do not use for cost estimates until pricing is verified in `PRICING_SOURCES.md`.*