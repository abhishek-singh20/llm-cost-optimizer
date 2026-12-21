# Pricing Sources

## Overview

This document tracks the authoritative pricing sources for the generative models defined in `MODEL_TIERS.md`. **Model-ID verification and pricing verification are tracked separately.** As of December 19, 2026, some model IDs are verified in official documentation, and some prices are verified from official pricing pages.

**Verification Date:** December 19, 2026

**Overall Model-ID Verification:** 17 model IDs tracked. 13 verified. 4 unverified. Verification percentage: 76.5%.

---

## Provider Pricing Sources

### OpenAI
**Official Pricing URL:** https://developers.openai.com/api/docs/pricing  
**Official Models URL:** https://developers.openai.com/api/docs/models  
**Models from MODEL_TIERS.md:** `gpt-6.3-astra`, `gpt-6.2-sol`, `gpt-6-luna` — **Model IDs Verified**

| Model ID | Model-ID Status | Input Price / 1M | Output Price / 1M | Cached Input / 1M | Cache Write 30-min / 1M | Cache Write 12-hr / 1M | Batch Price / 1M | Long-Context Premium | Committed Capacity | Source URL | Verified Date | Price Status |
|----------|-----------------|------------------|-------------------|-------------------|-------------------------|------------------------|------------------|----------------------|--------------------|------------|---------------|--------------|
| `gpt-6.3-astra` | ✅ Model ID Verified | 8.00 | 40.00 | 0.40 | 10.00 | 20.00 | 4.00 / 20.00 | PENDING | PENDING | https://developers.openai.com/api/docs/pricing | 2026-12-19 | ✅ VERIFIED (short-context) |
| `gpt-6.2-sol` | ✅ Model ID Verified | 2.00 | 10.00 | 0.10 | 2.50 | 5.00 | 1.00 / 5.00 | PENDING | PENDING | https://developers.openai.com/api/docs/pricing | 2026-12-19 | ✅ VERIFIED (short-context) |
| `gpt-6-luna` | ✅ Model ID Verified | 0.10 | 0.50 | 0.01 | 0.125 | 0.25 | 0.05 / 0.25 | PENDING | PENDING | https://developers.openai.com/api/docs/pricing | 2026-12-19 | ✅ VERIFIED (short-context) |

**Notes:** Model IDs verified at https://developers.openai.com/api/docs/models (December 19, 2026). Prices above are **standard short-context rates** from https://developers.openai.com/api/docs/pricing (December 19, 2026). Cache write has separate 30-minute ($10.00/$2.50/$0.125) and 12-hour ($20.00/$5.00/$0.25) TTL tiers. Batch prices are 50% of standard rates. Long-context rates differ and must be documented separately or explicitly excluded from MVP calculation. Committed capacity PENDING.

---

### Anthropic
**Official Pricing URL:** https://www.anthropic.com/pricing  
**Official Models URL:** https://platform.claude.com/docs/en/models/overview  
**Models from MODEL_TIERS.md:** `claude-opus-5-5`, `claude-sonnet-5-5`, `claude-haiku-5-5` — **Model IDs Verified**

| Model ID | Model-ID Status | Input Price / 1M | Output Price / 1M | Cached Input / 1M | Cache Write / 1M | Batch Price / 1M | Long-Context Premium | Committed Capacity | Source URL | Verified Date | Price Status |
|----------|-----------------|------------------|-------------------|-------------------|------------------|------------------|----------------------|--------------------|------------|---------------|--------------|
| `claude-opus-5-5` | ✅ Model ID Verified | PENDING | PENDING | PENDING | PENDING | PENDING | PENDING | PENDING | https://www.anthropic.com/pricing | — | ❓ UNVERIFIED |
| `claude-sonnet-5-5` | ✅ Model ID Verified | PENDING | PENDING | PENDING | PENDING | PENDING | PENDING | PENDING | https://www.anthropic.com/pricing | — | ❓ UNVERIFIED |
| `claude-haiku-5-5` | ✅ Model ID Verified | PENDING | PENDING | PENDING | PENDING | PENDING | PENDING | PENDING | https://www.anthropic.com/pricing | — | ❓ UNVERIFIED |

**Notes:** Model IDs verified at https://platform.claude.com/docs/en/models/overview (December 19, 2026). Prices, cache read/write, batch discounts, long-context premiums, and committed-capacity pricing remain PENDING verification from https://www.anthropic.com/pricing/.

---

### Google Gemini
**Official Pricing URL:** https://ai.google.dev/gemini-api/docs/pricing  
**Official Models URL:** https://ai.google.dev/gemini-api/docs/models  
**Models from MODEL_TIERS.md:** `gemini-3.8-flash`, `gemini-3.5-flash-lite` — **Model IDs UNVERIFIED**

| Model ID | Model-ID Status | Input Price / 1M | Output Price / 1M | Cached Input / 1M | Batch Price / 1M | Long-Context Premium | Committed Capacity | Source URL | Verified Date | Price Status |
|----------|-----------------|------------------|-------------------|-------------------|------------------|----------------------|--------------------|------------|---------------|--------------|
| `gemini-3.8-flash` | ❓ UNVERIFIED | PENDING | PENDING | PENDING | PENDING | PENDING | PENDING | https://ai.google.dev/gemini-api/docs/pricing | — | ❓ UNVERIFIED |
| `gemini-3.5-flash-lite` | ❓ UNVERIFIED | PENDING | PENDING | PENDING | PENDING | PENDING | PENDING | https://ai.google.dev/gemini-api/docs/pricing | — | ❓ UNVERIFIED |

**Notes:** Model IDs `gemini-3.8-flash`, `gemini-3.5-flash-lite` NOT confirmed in official model documentation at https://ai.google.dev/gemini-api/docs/models (December 19, 2026). Flagship tier also UNVERIFIED. No pricing entries can be validated until model IDs are confirmed at https://ai.google.dev/gemini-api/docs/models.

---

### Mistral
**Official Pricing URL:** https://mistral.ai/pricing/  
**Official Models URL:** https://docs.mistral.ai/models  
**Mistral Large 4.0 URL:** https://docs.mistral.ai/models/mistral-large-4-0  
**Mistral 5 Flash/Nano URL:** https://docs.mistral.ai/resources/release-notes/2026-12-17-mistral-5-nano-and-flash-public-preview  
**Models from MODEL_TIERS.md:** `mistral-large-4-0`, `mistral-5-flash`, `mistral-5-nano` — **Model IDs Verified**

| Model ID | Model-ID Status | Input Price / 1M | Output Price / 1M | Cached Input / 1M | Batch Price / 1M | Long-Context Premium | Committed Capacity | Source URL | Verified Date | Price Status |
|----------|-----------------|------------------|-------------------|-------------------|------------------|----------------------|--------------------|------------|---------------|--------------|
| `mistral-large-4-0` | ✅ Model ID Verified | 0.70 | 2.10 | 0.07 | PENDING | PENDING | PENDING | https://docs.mistral.ai/models/mistral-large-4-0 | 2026-12-19 | ✅ VERIFIED |
| `mistral-5-flash` | ✅ Model ID Verified | 0.21 | 0.60 | 0.025 | PENDING | PENDING | PENDING | https://docs.mistral.ai/resources/release-notes/2026-12-17-mistral-5-nano-and-flash-public-preview | 2026-12-19 | ✅ VERIFIED |
| `mistral-5-nano` | ✅ Model ID Verified | 0.105 | 0.30 | 0.0125 | PENDING | PENDING | PENDING | https://docs.mistral.ai/resources/release-notes/2026-12-17-mistral-5-nano-and-flash-public-preview | 2026-12-19 | ✅ VERIFIED |

**Notes:** Model IDs verified at https://docs.mistral.ai/models (December 19, 2026). Prices and cached input verified from official model pages. Batch discount is NOT confirmed as 50% — batch prices remain PENDING unless official source explicitly confirms discount. Long-context premiums and committed capacity PENDING.

---

### DeepSeek
**Official Pricing URL:** https://api-docs.deepseek.com/quick_start/pricing  
**Official Models URL:** https://api-docs.deepseek.com/  
**Models from MODEL_TIERS.md:** `deepseek-v4-pro`, `deepseek-flash` — **Model IDs Verified**

| Model ID | Model-ID Status | Peak Input / 1M | Off-Peak Input / 1M | Peak Output / 1M | Off-Peak Output / 1M | Cache-Hit Peak / 1M | Cache-Hit Off-Peak / 1M | Batch Price / 1M | Long-Context Premium | Committed Capacity | Source URL | Verified Date | Price Status |
|----------|-----------------|-----------------|---------------------|------------------|----------------------|---------------------|------------------------|------------------|----------------------|--------------------|------------|---------------|--------------|
| `deepseek-v4-pro` | ✅ Model ID Verified | 1.32 | 0.66 | 3.96 | 1.98 | 0.044 | 0.022 | PENDING | PENDING | PENDING | https://api-docs.deepseek.com/quick_start/pricing | 2026-12-19 | ✅ VERIFIED |
| `deepseek-flash` | ✅ Model ID Verified | 0.30 | 0.15 | 1.20 | 0.60 | 0.006 | 0.003 | PENDING | PENDING | PENDING | https://api-docs.deepseek.com/quick_start/pricing | 2026-12-19 | ✅ VERIFIED |

**Notes:** Model IDs verified at https://api-docs.deepseek.com/quick_start/pricing (December 19, 2026). **Peak/off-peak distinctions preserved** — never collapse into a single price. Cache-hit tiers also have peak/off-peak distinction. Batch prices, long-context premiums, and committed capacity remain PENDING.

---

### Groq (Hosted Open-Weight Provider)
**Official Pricing URL:** https://console.groq.com/pricing  
**Official Models URL:** https://console.groq.com/docs/models  
**Groq 120B URL:** https://console.groq.com/docs/model/openai/gpt-oss-120b  
**Groq 20B URL:** https://console.groq.com/docs/model/openai/gpt-oss-20b  
**Models from MODEL_TIERS.md:** `openai/gpt-oss-120b`, `openai/gpt-oss-20b`, `llama-3.3-70b-versatile`, `llama-3.1-8b-instant` — **Model IDs: `openai/gpt-oss-120b` Verified, `openai/gpt-oss-20b` Verified, others UNVERIFIED**

| Model ID | Model-ID Status | Input Price / 1M | Output Price / 1M | Cached Input / 1M | Batch Price / 1M | Long-Context Premium | Committed Capacity | Source URL | Verified Date | Price Status |
|----------|-----------------|------------------|-------------------|-------------------|------------------|----------------------|--------------------|------------|---------------|--------------|
| `openai/gpt-oss-120b` | ✅ Model ID Verified | 0.33 | 0.71 | 0.17 | PENDING | PENDING | PENDING | https://console.groq.com/docs/model/openai/gpt-oss-120b | 2026-12-19 | ✅ VERIFIED |
| `openai/gpt-oss-20b` | ✅ Model ID Verified | 0.17 | 0.36 | 0.09 | PENDING | PENDING | PENDING | https://console.groq.com/docs/model/openai/gpt-oss-20b | 2026-12-19 | ✅ VERIFIED |
| `llama-3.3-70b-versatile` | ❓ UNVERIFIED | PENDING | PENDING | PENDING | PENDING | PENDING | PENDING | https://console.groq.com/pricing | — | ❓ UNVERIFIED |
| `llama-3.1-8b-instant` | ❓ UNVERIFIED | PENDING | PENDING | PENDING | PENDING | PENDING | PENDING | https://console.groq.com/pricing | — | ❓ UNVERIFIED |

**Notes:** 
- Model IDs `openai/gpt-oss-120b` and `openai/gpt-oss-20b` verified at https://console.groq.com/docs/models (December 19, 2026). Specific model pages: https://console.groq.com/docs/model/openai/gpt-oss-120b and https://console.groq.com/docs/model/openai/gpt-oss-20b.
- Cached input prices recorded as listed (0.17 and 0.09) — **do not describe as exact 50% discount**.
- Batch prices remain PENDING unless official pricing source confirms them.
- `llama-3.3-70b-versatile` and `llama-3.1-8b-instant` NOT confirmed in official model documentation.
- No official deprecation notice found for Llama models; status is UNVERIFIED.
- Long-context premiums, committed capacity, and non-stacking rules remain PENDING.

---

## Embedding Models

**Note:** All embedding model IDs and pricing are UNVERIFIED. Zero models are listed; verification status applies to the provider endpoints.

| Provider | Source URL | Model-ID Status | Price Status |
|----------|------------|-----------------|--------------|
| OpenAI | https://openai.com/api/pricing/ | ❓ UNVERIFIED | ❓ UNVERIFIED |
| Google | https://ai.google.dev/gemini-api/docs/pricing | ❓ UNVERIFIED | ❓ UNVERIFIED |
| Mistral | https://mistral.ai/pricing/ | ❓ UNVERIFIED | ❓ UNVERIFIED |
| Cohere | https://cohere.com/pricing | ❓ UNVERIFIED | ❓ UNVERIFIED |
| Voyage AI | https://www.voyageai.com/pricing | ❓ UNVERIFIED | ❓ UNVERIFIED |

---

## Provider-Specific Pricing Rules (MVP Implementation Notes)

| Feature | OpenAI | Anthropic | Google | Mistral | DeepSeek | Groq |
|---------|--------|-----------|--------|---------|----------|------|
| **Prompt Caching** | ✅ Verified (short-context) | Check official docs | Check official docs | ✅ Verified | ✅ Verified (peak/off-peak) | ✅ Verified (gpt-oss) |
| **Batch Discount** | ✅ Verified (50%) | Check official docs | Check official docs | PENDING | PENDING | PENDING |
| **Committed Capacity** | PENDING | Check official docs | Check official docs | PENDING | PENDING | PENDING |
| **Pricing Granularity** | Per 1M tokens | Per 1M tokens | Per 1M tokens | Per 1M tokens | Per 1M tokens (peak/off-peak if applicable) | Per 1M tokens |

**Implementation Rule:** The cost engine MUST apply provider-specific pricing rules exactly as documented in official sources. Do not assume uniform discounts or caching behavior across providers. **DeepSeek: peak/off-peak preserved — never collapse into a single price.** **Groq: if caching and batch both exist, document whether they stack.** All rules pending official verification where marked. Committed-capacity discounts are not modeled unless exact official rates and eligibility terms are verified.

---

## Pricing Update Process

| Step | Description | Frequency | Owner |
|------|-------------|-----------|-------|
| **1. Source Verification** | Check each provider's official pricing page for changes | Monthly (minimum) | Cost Engineer |
| **2. Date Tracking** | Record verification date per model in this document | Per verification | Cost Engineer |
| **3. Change Review** | Compare new prices vs. previous; flag % changes >5% | Per verification | Cost Engineer + PM |
| **4. Version History** | Append changelog entry with old/new prices, date, source | Per change | Cost Engineer |
| **5. Deploy Update** | Update pricing database; run regression tests on cost engine | Per approved change | DevOps |

**Changelog Template:**
```
## [YYYY-MM-DD] Provider: Model(s)
- Model: old_input → new_input, old_output → new_output
- Source: [URL]
- Verified by: [Name]
- Change: [+% / -%] on input/output
```

---

## Verification Status Summary

| Provider | Models Tracked | Model IDs Verified | Input/Output Verified | Cached Input Verified | Cache Write Verified | Batch Verified | Long-Context Verified | Committed Capacity Verified |
|----------|----------------|--------------------|-----------------------|-----------------------|----------------------|----------------|-----------------------|----------------------------|
| OpenAI | 3 | ✅ 3/3 | ✅ 3/3 (short-context) | ✅ 3/3 | ✅ 3/3 (30-min/12-hr) | ✅ 3/3 | ❌ 0/3 | ❌ NO |
| Anthropic | 3 | ✅ 3/3 | ❌ 0/3 | ❌ 0/3 | ❌ 0/3 | ❌ 0/3 | ❌ 0/3 | ❌ NO |
| Google | 2 | ❌ 0/2 | ❌ 0/2 | ❌ 0/2 | ❌ 0/2 | ❌ 0/2 | ❌ 0/2 | ❌ NO |
| Mistral | 3 | ✅ 3/3 | ✅ 3/3 | ✅ 3/3 | ❌ 0/3 | ❌ 0/3 | ❌ 0/3 | ❌ NO |
| DeepSeek | 2 | ✅ 2/2 | ✅ 2/2 (peak/off-peak) | ✅ 2/2 (peak/off-peak) | ❌ 0/2 | ❌ 0/2 | ❌ 0/2 | ❌ NO |
| Groq | 4 | ✅ 2/4 | ✅ 2/2 | ✅ 2/2 | ❌ 0/2 | ❌ 0/2 | ❌ 0/2 | ❌ NO |
| **Embeddings** | 0 | NOT APPLICABLE | NOT APPLICABLE | N/A | N/A | N/A | N/A | N/A |

---

## Remaining Unverified Items

1. **OpenAI** — Long-context pricing; committed capacity
2. **Anthropic** — Standard prices, cache read/write, batch pricing, long-context pricing, committed capacity
3. **Google** — Two unverified candidate model IDs and all pricing
4. **Mistral** — Batch pricing, long-context pricing, committed capacity
5. **DeepSeek** — Batch pricing, long-context pricing, committed capacity
6. **Groq** — Two unverified Llama model IDs, batch pricing, long-context pricing, committed capacity, cache/batch stacking rules
7. **Embeddings** — No model IDs currently tracked; selection and verification pending

**Overall Model-ID Verification:** 17 model IDs tracked. 13 verified. 4 unverified. Verification percentage: 76.5%.

---

*This document reflects model-ID verification and pricing verification status as of December 19, 2026. Verified prices (with source URL and date): OpenAI short-context (3), Mistral (3), DeepSeek peak/off-peak (2), Groq gpt-oss (2). Prices UNVERIFIED: Anthropic (3), Google (2), Mistral batch, DeepSeek batch, Groq batch, long-context premiums (all), committed capacity (all). Model IDs verified: OpenAI (3), Anthropic (3), Mistral (3), DeepSeek (2), Groq (2). Model IDs UNVERIFIED: Google (2), Groq (2 remaining). Verification requires checking official source URLs listed above. Do not use PENDING prices for cost estimates.*