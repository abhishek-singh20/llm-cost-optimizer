/**
 * Part 3: Model & Pricing Database
 *
 * Pure TypeScript pricing catalog.
 * No React, side effects, or cost calculations.
 *
 * Sources:
 * - MODEL_TIERS.md
 * - PRICING_SOURCES.md
 *
 * Verification snapshot: December 19, 2026.
 * Missing or pending prices must remain undefined, never zero.
 */

export type ProviderName =
  | "OpenAI"
  | "Anthropic"
  | "Google Gemini"
  | "Mistral"
  | "DeepSeek"
  | "Groq";

export type Tier = "flagship" | "mid-tier" | "economy" | "other";

export type PriceStatus = "VERIFIED" | "UNVERIFIED";
export type ModelIdStatus = "VERIFIED" | "UNVERIFIED";

export type Currency = "USD";
export type Unit = "per 1M tokens";

export type PricingCoverage = {
  standard: PriceStatus;
  cacheRead: PriceStatus;
  cacheWrite: PriceStatus;
  batch: PriceStatus;
  longContext: PriceStatus;
  committedCapacity: PriceStatus;
};

export type CacheWriteTier = {
  retentionWindow: string;
  pricePer1M: number;
};

export type CacheWritePricing = {
  tiers: CacheWriteTier[];
};

export type BatchPricing = {
  inputPricePer1M?: number;
  outputPricePer1M?: number;
};

export type StandardPricing = {
  variant: "standard";
  inputPricePer1M?: number;
  outputPricePer1M?: number;
  cacheReadPricePer1M?: number;
  cacheWrite?: CacheWritePricing;
  batch?: BatchPricing;
  longContextPremium?: number;
  committedCapacity?: number;
};

export type PeakOffPeakPricing = {
  variant: "peak-off-peak";
  peakInputPricePer1M?: number;
  peakOutputPricePer1M?: number;
  offPeakInputPricePer1M?: number;
  offPeakOutputPricePer1M?: number;
  cacheHitPeakPricePer1M?: number;
  cacheHitOffPeakPricePer1M?: number;
  batch?: BatchPricing;
};

export type PricingShape = StandardPricing | PeakOffPeakPricing;

export type SourceReference = {
  type: "model-id" | "standard-pricing" | "cache-pricing" | "batch-pricing";
  url: string;
  name: string;
  lastChecked: string | null;
  verificationDate: string | null;
};

export type PricingMetadata = {
  sources: SourceReference[];
  modelIdStatus: ModelIdStatus;
  pricingCoverage: PricingCoverage;
  notes?: string[];
};

export type PricingRecord = {
  provider: ProviderName;
  modelId: string;
  tier: Tier;
  pricing: PricingShape;
  currency: Currency;
  unit: Unit;
  metadata: PricingMetadata;
};

export type PricingCatalog = {
  version: number;
  lastChecked: string;
  records: PricingRecord[];
};

export type CatalogModelOption = {
  modelId: string;
  modelIdStatus: ModelIdStatus;
  standardPricingStatus: PriceStatus;
};

export type CatalogOptionsByProvider = Record<
  ProviderName,
  CatalogModelOption[]
>;

/**
 * Stage 2A: OpenAI pricing records.
 * Prices are verified short-context USD rates per 1M tokens.
 */
const openAIRecords: PricingRecord[] = [
  {
    provider: "OpenAI",
    modelId: "gpt-6.3-astra",
    tier: "flagship",
    currency: "USD",
    unit: "per 1M tokens",
    pricing: {
      variant: "standard",
      inputPricePer1M: 8.00,
      outputPricePer1M: 40.00,
      cacheReadPricePer1M: 0.40,
      cacheWrite: {
        tiers: [
          { retentionWindow: "30min", pricePer1M: 10.00 },
          { retentionWindow: "12hr", pricePer1M: 20.00 }
        ]
      },
      batch: {
        inputPricePer1M: 4.00,
        outputPricePer1M: 20.00
      }
    },
    metadata: {
      modelIdStatus: "VERIFIED",
      pricingCoverage: {
        standard: "VERIFIED",
        cacheRead: "VERIFIED",
        cacheWrite: "VERIFIED",
        batch: "VERIFIED",
        longContext: "UNVERIFIED",
        committedCapacity: "UNVERIFIED"
      },
      sources: [
        {
          type: "model-id",
          name: "OpenAI Models",
          url: "https://developers.openai.com/api/docs/models",
          lastChecked: "2026-12-19",
          verificationDate: "2026-12-19"
        },
        {
          type: "standard-pricing",
          name: "OpenAI API Pricing",
          url: "https://developers.openai.com/api/docs/pricing",
          lastChecked: "2026-12-19",
          verificationDate: "2026-12-19"
        },
        {
          type: "cache-pricing",
          name: "OpenAI API Pricing",
          url: "https://developers.openai.com/api/docs/pricing",
          lastChecked: "2026-12-19",
          verificationDate: "2026-12-19"
        },
        {
          type: "batch-pricing",
          name: "OpenAI API Pricing",
          url: "https://developers.openai.com/api/docs/pricing",
          lastChecked: "2026-12-19",
          verificationDate: "2026-12-19"
        }
      ],
      notes: [
        "Verified short-context rates only.",
        "Cache write has separate 30-minute and 12-hour retention prices.",
        "Batch prices are 50% of standard rates.",
        "Long-context pricing and committed capacity are pending."
      ]
    }
  },
  {
    provider: "OpenAI",
    modelId: "gpt-6.2-sol",
    tier: "flagship",
    currency: "USD",
    unit: "per 1M tokens",
    pricing: {
      variant: "standard",
      inputPricePer1M: 2.00,
      outputPricePer1M: 10.00,
      cacheReadPricePer1M: 0.10,
      cacheWrite: {
        tiers: [
          { retentionWindow: "30min", pricePer1M: 2.50 },
          { retentionWindow: "12hr", pricePer1M: 5.00 }
        ]
      },
      batch: {
        inputPricePer1M: 1.00,
        outputPricePer1M: 5.00
      }
    },
    metadata: {
      modelIdStatus: "VERIFIED",
      pricingCoverage: {
        standard: "VERIFIED",
        cacheRead: "VERIFIED",
        cacheWrite: "VERIFIED",
        batch: "VERIFIED",
        longContext: "UNVERIFIED",
        committedCapacity: "UNVERIFIED"
      },
      sources: [
        {
          type: "model-id",
          name: "OpenAI Models",
          url: "https://developers.openai.com/api/docs/models",
          lastChecked: "2026-12-19",
          verificationDate: "2026-12-19"
        },
        {
          type: "standard-pricing",
          name: "OpenAI API Pricing",
          url: "https://developers.openai.com/api/docs/pricing",
          lastChecked: "2026-12-19",
          verificationDate: "2026-12-19"
        },
        {
          type: "cache-pricing",
          name: "OpenAI API Pricing",
          url: "https://developers.openai.com/api/docs/pricing",
          lastChecked: "2026-12-19",
          verificationDate: "2026-12-19"
        },
        {
          type: "batch-pricing",
          name: "OpenAI API Pricing",
          url: "https://developers.openai.com/api/docs/pricing",
          lastChecked: "2026-12-19",
          verificationDate: "2026-12-19"
        }
      ],
      notes: [
        "Verified short-context rates only.",
        "Cache write has separate 30-minute and 12-hour retention prices.",
        "Batch prices are 50% of standard rates.",
        "Long-context pricing and committed capacity are pending."
      ]
    }
  },
  {
    provider: "OpenAI",
    modelId: "gpt-6-luna",
    tier: "mid-tier",
    currency: "USD",
    unit: "per 1M tokens",
    pricing: {
      variant: "standard",
      inputPricePer1M: 0.10,
      outputPricePer1M: 0.50,
      cacheReadPricePer1M: 0.01,
      cacheWrite: {
        tiers: [
          { retentionWindow: "30min", pricePer1M: 0.125 },
          { retentionWindow: "12hr", pricePer1M: 0.25 }
        ]
      },
      batch: {
        inputPricePer1M: 0.05,
        outputPricePer1M: 0.25
      }
    },
    metadata: {
      modelIdStatus: "VERIFIED",
      pricingCoverage: {
        standard: "VERIFIED",
        cacheRead: "VERIFIED",
        cacheWrite: "VERIFIED",
        batch: "VERIFIED",
        longContext: "UNVERIFIED",
        committedCapacity: "UNVERIFIED"
      },
      sources: [
        {
          type: "model-id",
          name: "OpenAI Models",
          url: "https://developers.openai.com/api/docs/models",
          lastChecked: "2026-12-19",
          verificationDate: "2026-12-19"
        },
        {
          type: "standard-pricing",
          name: "OpenAI API Pricing",
          url: "https://developers.openai.com/api/docs/pricing",
          lastChecked: "2026-12-19",
          verificationDate: "2026-12-19"
        },
        {
          type: "cache-pricing",
          name: "OpenAI API Pricing",
          url: "https://developers.openai.com/api/docs/pricing",
          lastChecked: "2026-12-19",
          verificationDate: "2026-12-19"
        },
        {
          type: "batch-pricing",
          name: "OpenAI API Pricing",
          url: "https://developers.openai.com/api/docs/pricing",
          lastChecked: "2026-12-19",
          verificationDate: "2026-12-19"
        }
      ],
      notes: [
        "Verified short-context rates only.",
        "Cache write has separate 30-minute and 12-hour retention prices.",
        "Batch prices are 50% of standard rates.",
        "Long-context pricing and committed capacity are pending."
      ]
    }
  }
];

/**
 * Stage 2B: Anthropic model records.
 * Model IDs verified; all pricing remains PENDING.
 */
const anthropicRecords: PricingRecord[] = [
  {
    provider: "Anthropic",
    modelId: "claude-opus-5-5",
    tier: "flagship",
    currency: "USD",
    unit: "per 1M tokens",
    pricing: { variant: "standard" },
    metadata: {
      modelIdStatus: "VERIFIED",
      pricingCoverage: {
        standard: "UNVERIFIED",
        cacheRead: "UNVERIFIED",
        cacheWrite: "UNVERIFIED",
        batch: "UNVERIFIED",
        longContext: "UNVERIFIED",
        committedCapacity: "UNVERIFIED"
      },
      sources: [
        {
          type: "model-id",
          name: "Anthropic Models Overview",
          url: "https://platform.claude.com/docs/en/models/overview",
          lastChecked: "2026-12-19",
          verificationDate: "2026-12-19"
        }
      ],
      notes: ["All pricing fields are pending official verification."]
    }
  },
  {
    provider: "Anthropic",
    modelId: "claude-sonnet-5-5",
    tier: "mid-tier",
    currency: "USD",
    unit: "per 1M tokens",
    pricing: { variant: "standard" },
    metadata: {
      modelIdStatus: "VERIFIED",
      pricingCoverage: {
        standard: "UNVERIFIED",
        cacheRead: "UNVERIFIED",
        cacheWrite: "UNVERIFIED",
        batch: "UNVERIFIED",
        longContext: "UNVERIFIED",
        committedCapacity: "UNVERIFIED"
      },
      sources: [
        {
          type: "model-id",
          name: "Anthropic Models Overview",
          url: "https://platform.claude.com/docs/en/models/overview",
          lastChecked: "2026-12-19",
          verificationDate: "2026-12-19"
        }
      ],
      notes: ["All pricing fields are pending official verification."]
    }
  },
  {
    provider: "Anthropic",
    modelId: "claude-haiku-5-5",
    tier: "economy",
    currency: "USD",
    unit: "per 1M tokens",
    pricing: { variant: "standard" },
    metadata: {
      modelIdStatus: "VERIFIED",
      pricingCoverage: {
        standard: "UNVERIFIED",
        cacheRead: "UNVERIFIED",
        cacheWrite: "UNVERIFIED",
        batch: "UNVERIFIED",
        longContext: "UNVERIFIED",
        committedCapacity: "UNVERIFIED"
      },
      sources: [
        {
          type: "model-id",
          name: "Anthropic Models Overview",
          url: "https://platform.claude.com/docs/en/models/overview",
          lastChecked: "2026-12-19",
          verificationDate: "2026-12-19"
        }
      ],
      notes: ["All pricing fields are pending official verification."]
    }
  }
];

/**
 * Stage 2C: Google Gemini candidate records.
 * Both model IDs and all pricing are UNVERIFIED.
 */
const googleGeminiRecords: PricingRecord[] = [
  {
    provider: "Google Gemini",
    modelId: "gemini-3.8-flash",
    tier: "mid-tier",
    currency: "USD",
    unit: "per 1M tokens",
    pricing: { variant: "standard" },
    metadata: {
      modelIdStatus: "UNVERIFIED",
      pricingCoverage: {
        standard: "UNVERIFIED",
        cacheRead: "UNVERIFIED",
        cacheWrite: "UNVERIFIED",
        batch: "UNVERIFIED",
        longContext: "UNVERIFIED",
        committedCapacity: "UNVERIFIED"
      },
      sources: [
        {
          type: "model-id",
          name: "Google Gemini Models",
          url: "https://ai.google.dev/gemini-api/docs/models",
          lastChecked: "2026-12-19",
          verificationDate: null
        }
      ],
      notes: [
        "Candidate model ID not confirmed in official model documentation.",
        "All pricing is pending; do not use for cost estimates."
      ]
    }
  },
  {
    provider: "Google Gemini",
    modelId: "gemini-3.5-flash-lite",
    tier: "economy",
    currency: "USD",
    unit: "per 1M tokens",
    pricing: { variant: "standard" },
    metadata: {
      modelIdStatus: "UNVERIFIED",
      pricingCoverage: {
        standard: "UNVERIFIED",
        cacheRead: "UNVERIFIED",
        cacheWrite: "UNVERIFIED",
        batch: "UNVERIFIED",
        longContext: "UNVERIFIED",
        committedCapacity: "UNVERIFIED"
      },
      sources: [
        {
          type: "model-id",
          name: "Google Gemini Models",
          url: "https://ai.google.dev/gemini-api/docs/models",
          lastChecked: "2026-12-19",
          verificationDate: null
        }
      ],
      notes: [
        "Candidate model ID not confirmed in official model documentation.",
        "All pricing is pending; do not use for cost estimates."
      ]
    }
  }
];

/**
 * Stage 2D: Mistral pricing records.
 * Standard and cached-input prices are verified.
 * Batch, long-context and committed-capacity prices are pending.
 */
const mistralRecords: PricingRecord[] = [
  {
    provider: "Mistral",
    modelId: "mistral-large-4-0",
    tier: "flagship",
    currency: "USD",
    unit: "per 1M tokens",
    pricing: {
      variant: "standard",
      inputPricePer1M: 0.70,
      outputPricePer1M: 2.10,
      cacheReadPricePer1M: 0.07
    },
    metadata: {
      modelIdStatus: "VERIFIED",
      pricingCoverage: {
        standard: "VERIFIED",
        cacheRead: "VERIFIED",
        cacheWrite: "UNVERIFIED",
        batch: "UNVERIFIED",
        longContext: "UNVERIFIED",
        committedCapacity: "UNVERIFIED"
      },
      sources: [
        {
          type: "model-id",
          name: "Mistral Models",
          url: "https://docs.mistral.ai/models",
          lastChecked: "2026-12-19",
          verificationDate: "2026-12-19"
        },
        {
          type: "standard-pricing",
          name: "Mistral Large 4.0",
          url: "https://docs.mistral.ai/models/mistral-large-4-0",
          lastChecked: "2026-12-19",
          verificationDate: "2026-12-19"
        },
        {
          type: "cache-pricing",
          name: "Mistral Large 4.0",
          url: "https://docs.mistral.ai/models/mistral-large-4-0",
          lastChecked: "2026-12-19",
          verificationDate: "2026-12-19"
        }
      ],
      notes: [
        "Standard and cached-input prices verified.",
        "Batch pricing is pending; no discount is assumed.",
        "Long-context pricing and committed capacity are pending."
      ]
    }
  },
  {
    provider: "Mistral",
    modelId: "mistral-5-flash",
    tier: "mid-tier",
    currency: "USD",
    unit: "per 1M tokens",
    pricing: {
      variant: "standard",
      inputPricePer1M: 0.21,
      outputPricePer1M: 0.60,
      cacheReadPricePer1M: 0.025
    },
    metadata: {
      modelIdStatus: "VERIFIED",
      pricingCoverage: {
        standard: "VERIFIED",
        cacheRead: "VERIFIED",
        cacheWrite: "UNVERIFIED",
        batch: "UNVERIFIED",
        longContext: "UNVERIFIED",
        committedCapacity: "UNVERIFIED"
      },
      sources: [
        {
          type: "model-id",
          name: "Mistral 5 Flash and Nano Release Notes",
          url: "https://docs.mistral.ai/resources/release-notes/2026-12-17-mistral-5-nano-and-flash-public-preview",
          lastChecked: "2026-12-19",
          verificationDate: "2026-12-19"
        },
        {
          type: "standard-pricing",
          name: "Mistral 5 Flash and Nano Release Notes",
          url: "https://docs.mistral.ai/resources/release-notes/2026-12-17-mistral-5-nano-and-flash-public-preview",
          lastChecked: "2026-12-19",
          verificationDate: "2026-12-19"
        },
        {
          type: "cache-pricing",
          name: "Mistral 5 Flash and Nano Release Notes",
          url: "https://docs.mistral.ai/resources/release-notes/2026-12-17-mistral-5-nano-and-flash-public-preview",
          lastChecked: "2026-12-19",
          verificationDate: "2026-12-19"
        }
      ],
      notes: [
        "Standard and cached-input prices verified.",
        "Batch pricing is pending; no discount is assumed.",
        "Long-context pricing and committed capacity are pending."
      ]
    }
  },
  {
    provider: "Mistral",
    modelId: "mistral-5-nano",
    tier: "economy",
    currency: "USD",
    unit: "per 1M tokens",
    pricing: {
      variant: "standard",
      inputPricePer1M: 0.105,
      outputPricePer1M: 0.30,
      cacheReadPricePer1M: 0.0125
    },
    metadata: {
      modelIdStatus: "VERIFIED",
      pricingCoverage: {
        standard: "VERIFIED",
        cacheRead: "VERIFIED",
        cacheWrite: "UNVERIFIED",
        batch: "UNVERIFIED",
        longContext: "UNVERIFIED",
        committedCapacity: "UNVERIFIED"
      },
      sources: [
        {
          type: "model-id",
          name: "Mistral 5 Flash and Nano Release Notes",
          url: "https://docs.mistral.ai/resources/release-notes/2026-12-17-mistral-5-nano-and-flash-public-preview",
          lastChecked: "2026-12-19",
          verificationDate: "2026-12-19"
        },
        {
          type: "standard-pricing",
          name: "Mistral 5 Flash and Nano Release Notes",
          url: "https://docs.mistral.ai/resources/release-notes/2026-12-17-mistral-5-nano-and-flash-public-preview",
          lastChecked: "2026-12-19",
          verificationDate: "2026-12-19"
        },
        {
          type: "cache-pricing",
          name: "Mistral 5 Flash and Nano Release Notes",
          url: "https://docs.mistral.ai/resources/release-notes/2026-12-17-mistral-5-nano-and-flash-public-preview",
          lastChecked: "2026-12-19",
          verificationDate: "2026-12-19"
        }
      ],
      notes: [
        "Standard and cached-input prices verified.",
        "Batch pricing is pending; no discount is assumed.",
        "Long-context pricing and committed capacity are pending."
      ]
    }
  }
];

/**
 * Stage 2E: DeepSeek pricing records.
 * Peak and off-peak rates must remain separate.
 */
const deepSeekRecords: PricingRecord[] = [
  {
    provider: "DeepSeek",
    modelId: "deepseek-v4-pro",
    tier: "flagship",
    currency: "USD",
    unit: "per 1M tokens",
    pricing: {
      variant: "peak-off-peak",
      peakInputPricePer1M: 1.32,
      offPeakInputPricePer1M: 0.66,
      peakOutputPricePer1M: 3.96,
      offPeakOutputPricePer1M: 1.98,
      cacheHitPeakPricePer1M: 0.044,
      cacheHitOffPeakPricePer1M: 0.022
    },
    metadata: {
      modelIdStatus: "VERIFIED",
      pricingCoverage: {
        standard: "VERIFIED",
        cacheRead: "VERIFIED",
        cacheWrite: "UNVERIFIED",
        batch: "UNVERIFIED",
        longContext: "UNVERIFIED",
        committedCapacity: "UNVERIFIED"
      },
      sources: [
        {
          type: "model-id",
          name: "DeepSeek API Pricing",
          url: "https://api-docs.deepseek.com/quick_start/pricing",
          lastChecked: "2026-12-19",
          verificationDate: "2026-12-19"
        },
        {
          type: "standard-pricing",
          name: "DeepSeek API Pricing",
          url: "https://api-docs.deepseek.com/quick_start/pricing",
          lastChecked: "2026-12-19",
          verificationDate: "2026-12-19"
        },
        {
          type: "cache-pricing",
          name: "DeepSeek API Pricing",
          url: "https://api-docs.deepseek.com/quick_start/pricing",
          lastChecked: "2026-12-19",
          verificationDate: "2026-12-19"
        }
      ],
      notes: [
        "Peak and off-peak input/output rates are stored separately.",
        "Cache-hit rates also have separate peak and off-peak values.",
        "Batch pricing, long-context pricing and committed capacity are pending."
      ]
    }
  },
  {
    provider: "DeepSeek",
    modelId: "deepseek-flash",
    tier: "mid-tier",
    currency: "USD",
    unit: "per 1M tokens",
    pricing: {
      variant: "peak-off-peak",
      peakInputPricePer1M: 0.30,
      offPeakInputPricePer1M: 0.15,
      peakOutputPricePer1M: 1.20,
      offPeakOutputPricePer1M: 0.60,
      cacheHitPeakPricePer1M: 0.006,
      cacheHitOffPeakPricePer1M: 0.003
    },
    metadata: {
      modelIdStatus: "VERIFIED",
      pricingCoverage: {
        standard: "VERIFIED",
        cacheRead: "VERIFIED",
        cacheWrite: "UNVERIFIED",
        batch: "UNVERIFIED",
        longContext: "UNVERIFIED",
        committedCapacity: "UNVERIFIED"
      },
      sources: [
        {
          type: "model-id",
          name: "DeepSeek API Pricing",
          url: "https://api-docs.deepseek.com/quick_start/pricing",
          lastChecked: "2026-12-19",
          verificationDate: "2026-12-19"
        },
        {
          type: "standard-pricing",
          name: "DeepSeek API Pricing",
          url: "https://api-docs.deepseek.com/quick_start/pricing",
          lastChecked: "2026-12-19",
          verificationDate: "2026-12-19"
        },
        {
          type: "cache-pricing",
          name: "DeepSeek API Pricing",
          url: "https://api-docs.deepseek.com/quick_start/pricing",
          lastChecked: "2026-12-19",
          verificationDate: "2026-12-19"
        }
      ],
      notes: [
        "Peak and off-peak input/output rates are stored separately.",
        "Cache-hit rates also have separate peak and off-peak values.",
        "Batch pricing, long-context pricing and committed capacity are pending."
      ]
    }
  }
];

/**
 * Stage 2F: Groq pricing records.
 * GPT-OSS standard and cached-input prices are verified.
 * Llama candidate IDs and prices remain unverified.
 */
const groqRecords: PricingRecord[] = [
  {
    provider: "Groq",
    modelId: "openai/gpt-oss-120b",
    tier: "flagship",
    currency: "USD",
    unit: "per 1M tokens",
    pricing: {
      variant: "standard",
      inputPricePer1M: 0.33,
      outputPricePer1M: 0.71,
      cacheReadPricePer1M: 0.17
    },
    metadata: {
      modelIdStatus: "VERIFIED",
      pricingCoverage: {
        standard: "VERIFIED",
        cacheRead: "VERIFIED",
        cacheWrite: "UNVERIFIED",
        batch: "UNVERIFIED",
        longContext: "UNVERIFIED",
        committedCapacity: "UNVERIFIED"
      },
      sources: [
        {
          type: "model-id",
          name: "Groq Models",
          url: "https://console.groq.com/docs/models",
          lastChecked: "2026-12-19",
          verificationDate: "2026-12-19"
        },
        {
          type: "standard-pricing",
          name: "Groq GPT-OSS 120B",
          url: "https://console.groq.com/docs/model/openai/gpt-oss-120b",
          lastChecked: "2026-12-19",
          verificationDate: "2026-12-19"
        },
        {
          type: "cache-pricing",
          name: "Groq GPT-OSS 120B",
          url: "https://console.groq.com/docs/model/openai/gpt-oss-120b",
          lastChecked: "2026-12-19",
          verificationDate: "2026-12-19"
        }
      ],
      notes: [
        "Standard and cached-input prices verified.",
        "The cached-input price is stored directly; no discount percentage is assumed.",
        "Batch pricing and cache-plus-batch stacking rules are pending.",
        "Long-context pricing and committed capacity are pending."
      ]
    }
  },
  {
    provider: "Groq",
    modelId: "openai/gpt-oss-20b",
    tier: "economy",
    currency: "USD",
    unit: "per 1M tokens",
    pricing: {
      variant: "standard",
      inputPricePer1M: 0.17,
      outputPricePer1M: 0.36,
      cacheReadPricePer1M: 0.09
    },
    metadata: {
      modelIdStatus: "VERIFIED",
      pricingCoverage: {
        standard: "VERIFIED",
        cacheRead: "VERIFIED",
        cacheWrite: "UNVERIFIED",
        batch: "UNVERIFIED",
        longContext: "UNVERIFIED",
        committedCapacity: "UNVERIFIED"
      },
      sources: [
        {
          type: "model-id",
          name: "Groq Models",
          url: "https://console.groq.com/docs/models",
          lastChecked: "2026-12-19",
          verificationDate: "2026-12-19"
        },
        {
          type: "standard-pricing",
          name: "Groq GPT-OSS 20B",
          url: "https://console.groq.com/docs/model/openai/gpt-oss-20b",
          lastChecked: "2026-12-19",
          verificationDate: "2026-12-19"
        },
        {
          type: "cache-pricing",
          name: "Groq GPT-OSS 20B",
          url: "https://console.groq.com/docs/model/openai/gpt-oss-20b",
          lastChecked: "2026-12-19",
          verificationDate: "2026-12-19"
        }
      ],
      notes: [
        "Standard and cached-input prices verified.",
        "The cached-input price is stored directly; no discount percentage is assumed.",
        "Batch pricing and cache-plus-batch stacking rules are pending.",
        "Long-context pricing and committed capacity are pending."
      ]
    }
  },
  {
    provider: "Groq",
    modelId: "llama-3.3-70b-versatile",
    tier: "other",
    currency: "USD",
    unit: "per 1M tokens",
    pricing: {
      variant: "standard"
    },
    metadata: {
      modelIdStatus: "UNVERIFIED",
      pricingCoverage: {
        standard: "UNVERIFIED",
        cacheRead: "UNVERIFIED",
        cacheWrite: "UNVERIFIED",
        batch: "UNVERIFIED",
        longContext: "UNVERIFIED",
        committedCapacity: "UNVERIFIED"
      },
      sources: [
        {
          type: "model-id",
          name: "Groq Models",
          url: "https://console.groq.com/docs/models",
          lastChecked: "2026-12-19",
          verificationDate: null
        }
      ],
      notes: [
        "Candidate model ID is unverified.",
        "Pricing is unavailable and must not be used for cost estimates."
      ]
    }
  },
  {
    provider: "Groq",
    modelId: "llama-3.1-8b-instant",
    tier: "other",
    currency: "USD",
    unit: "per 1M tokens",
    pricing: {
      variant: "standard"
    },
    metadata: {
      modelIdStatus: "UNVERIFIED",
      pricingCoverage: {
        standard: "UNVERIFIED",
        cacheRead: "UNVERIFIED",
        cacheWrite: "UNVERIFIED",
        batch: "UNVERIFIED",
        longContext: "UNVERIFIED",
        committedCapacity: "UNVERIFIED"
      },
      sources: [
        {
          type: "model-id",
          name: "Groq Models",
          url: "https://console.groq.com/docs/models",
          lastChecked: "2026-12-19",
          verificationDate: null
        }
      ],
      notes: [
        "Candidate model ID is unverified.",
        "Pricing is unavailable and must not be used for cost estimates."
      ]
    }
  }
];

/**
 * Combined model and pricing catalog.
 * Model and pricing verification statuses are tracked independently.
 */
export const pricingCatalog: PricingCatalog = {
  version: 1,
  lastChecked: "2026-12-19",
  records: [
    ...openAIRecords,
    ...anthropicRecords,
    ...googleGeminiRecords,
    ...mistralRecords,
    ...deepSeekRecords,
    ...groqRecords
  ]
};

/**
 * Stage 3A: Catalog lookup, filtering and validation functions.
 */

export function computePriceStatus(
  coverage: PricingCoverage
): PriceStatus {
  return coverage.standard;
}

export function getPricingForModel(
  provider: ProviderName,
  modelId: string
): PricingRecord | undefined {
  return pricingCatalog.records.find(
    (record) =>
      record.provider === provider && record.modelId === modelId
  );
}

export function getPricingByProvider(
  provider: ProviderName
): PricingRecord[] {
  return pricingCatalog.records.filter(
    (record) => record.provider === provider
  );
}

export function getCatalogOptionsByProvider(): CatalogOptionsByProvider {
  const providers: ProviderName[] = [
    "OpenAI",
    "Anthropic",
    "Google Gemini",
    "Mistral",
    "DeepSeek",
    "Groq"
  ];

  return Object.fromEntries(
    providers.map((provider) => [
      provider,
      getPricingByProvider(provider).map((record) => ({
        modelId: record.modelId,
        modelIdStatus: record.metadata.modelIdStatus,
        standardPricingStatus: computePriceStatus(
          record.metadata.pricingCoverage
        )
      }))
    ])
  ) as CatalogOptionsByProvider;
}

export function getVerifiedPricing(): PricingRecord[] {
  return pricingCatalog.records.filter(
    (record) =>
      record.metadata.modelIdStatus === "VERIFIED" &&
      computePriceStatus(record.metadata.pricingCoverage) === "VERIFIED"
  );
}

export function getUnverifiedPricing(): PricingRecord[] {
  return pricingCatalog.records.filter(
    (record) =>
      record.metadata.modelIdStatus !== "VERIFIED" ||
      computePriceStatus(record.metadata.pricingCoverage) !== "VERIFIED"
  );
}

export function isModelPricingVerified(
  provider: ProviderName,
  modelId: string
): boolean {
  const record = getPricingForModel(provider, modelId);

  return (
    record !== undefined &&
    record.metadata.modelIdStatus === "VERIFIED" &&
    computePriceStatus(record.metadata.pricingCoverage) === "VERIFIED"
  );
}

export type CatalogValidationResult = {
  valid: boolean;
  problems: string[];
};

export function validateCatalog(
  catalog: PricingCatalog
): CatalogValidationResult {
  const problems: string[] = [];
  const seenModels = new Set<string>();

  for (const record of catalog.records) {
    const modelKey = `${record.provider}:${record.modelId}`;

    if (!record.modelId.trim()) {
      problems.push(`Empty model ID for provider ${record.provider}.`);
    }

    if (seenModels.has(modelKey)) {
      problems.push(`Duplicate model record: ${modelKey}.`);
    }
    seenModels.add(modelKey);

    const pricing = record.pricing;
    const coverage = record.metadata.pricingCoverage;

    const standardFields =
      pricing.variant === "standard"
        ? [pricing.inputPricePer1M, pricing.outputPricePer1M]
        : [
            pricing.peakInputPricePer1M,
            pricing.peakOutputPricePer1M,
            pricing.offPeakInputPricePer1M,
            pricing.offPeakOutputPricePer1M
          ];

    const standardPresent = standardFields.every(
      (value) => value !== undefined
    );

    if (coverage.standard === "VERIFIED" && !standardPresent) {
      problems.push(`${modelKey}: standard pricing is marked VERIFIED but required prices are missing.`);
    }

    if (coverage.standard === "UNVERIFIED" && standardPresent) {
      problems.push(`${modelKey}: standard prices exist but coverage is marked UNVERIFIED.`);
    }

    const cacheReadFields =
      pricing.variant === "standard"
        ? [pricing.cacheReadPricePer1M]
        : [
            pricing.cacheHitPeakPricePer1M,
            pricing.cacheHitOffPeakPricePer1M
          ];

    const cacheReadPresent = cacheReadFields.every(
      (value) => value !== undefined
    );

    if (coverage.cacheRead === "VERIFIED" && !cacheReadPresent) {
      problems.push(`${modelKey}: cache-read pricing is marked VERIFIED but required prices are missing.`);
    }

    if (coverage.cacheRead === "UNVERIFIED" &&
        cacheReadFields.some((value) => value !== undefined)) {
      problems.push(`${modelKey}: cache-read prices exist but coverage is marked UNVERIFIED.`);
    }

    const cacheWriteTiers =
      pricing.variant === "standard"
        ? pricing.cacheWrite?.tiers ?? []
        : [];

    const requiredCacheWriteTiers =
      record.provider === "OpenAI"
        ? ["30min", "12hr"]
        : record.provider === "Anthropic"
          ? ["5min", "1hr"]
          : [];

    const cacheWritePresent =
      requiredCacheWriteTiers.length > 0 &&
      requiredCacheWriteTiers.every((window) =>
        cacheWriteTiers.some((tier) => tier.retentionWindow === window)
      );

    if (coverage.cacheWrite === "VERIFIED" && !cacheWritePresent) {
      problems.push(`${modelKey}: cache-write pricing is marked VERIFIED but required retention tiers are missing.`);
    }

    if (coverage.cacheWrite === "UNVERIFIED" && cacheWriteTiers.length > 0) {
      problems.push(`${modelKey}: cache-write prices exist but coverage is marked UNVERIFIED.`);
    }

    const batch = pricing.batch;
    const batchPresent =
      batch?.inputPricePer1M !== undefined &&
      batch?.outputPricePer1M !== undefined;

    if (coverage.batch === "VERIFIED" && !batchPresent) {
      problems.push(`${modelKey}: batch pricing is marked VERIFIED but input or output price is missing.`);
    }

    if (coverage.batch === "UNVERIFIED" && batch !== undefined) {
      problems.push(`${modelKey}: batch pricing exists but coverage is marked UNVERIFIED.`);
    }

    if (coverage.longContext === "VERIFIED") {
      problems.push(`${modelKey}: long-context pricing cannot be marked VERIFIED until supported pricing is added.`);
    }

    if (coverage.committedCapacity === "VERIFIED") {
      problems.push(`${modelKey}: committed-capacity pricing cannot be marked VERIFIED until supported pricing is added.`);
    }

    if (pricing.variant === "standard") {
      if (pricing.longContextPremium !== undefined &&
          coverage.longContext !== "VERIFIED") {
        problems.push(`${modelKey}: long-context price exists without VERIFIED coverage.`);
      }

      if (pricing.committedCapacity !== undefined &&
          coverage.committedCapacity !== "VERIFIED") {
        problems.push(`${modelKey}: committed-capacity price exists without VERIFIED coverage.`);
      }
    }

    const numericPrices: number[] = [];

    if (pricing.variant === "standard") {
      numericPrices.push(
        ...[
          pricing.inputPricePer1M,
          pricing.outputPricePer1M,
          pricing.cacheReadPricePer1M,
          pricing.longContextPremium,
          pricing.committedCapacity,
          ...cacheWriteTiers.map((tier) => tier.pricePer1M),
          pricing.batch?.inputPricePer1M,
          pricing.batch?.outputPricePer1M
        ].filter((value): value is number => value !== undefined)
      );
    } else {
      numericPrices.push(
        ...[
          pricing.peakInputPricePer1M,
          pricing.peakOutputPricePer1M,
          pricing.offPeakInputPricePer1M,
          pricing.offPeakOutputPricePer1M,
          pricing.cacheHitPeakPricePer1M,
          pricing.cacheHitOffPeakPricePer1M,
          pricing.batch?.inputPricePer1M,
          pricing.batch?.outputPricePer1M
        ].filter((value): value is number => value !== undefined)
      );
    }

    for (const price of numericPrices) {
      if (!Number.isFinite(price) || price < 0) {
        problems.push(`${modelKey}: pricing contains a negative or non-finite value.`);
        break;
      }
    }

    const modelIdSource = record.metadata.sources.find(
      (source) => source.type === "model-id"
    );

    if (record.metadata.modelIdStatus === "VERIFIED" &&
        (!modelIdSource || !modelIdSource.verificationDate)) {
      problems.push(`${modelKey}: verified model ID requires a verified model-ID source.`);
    }

    if (record.metadata.modelIdStatus === "UNVERIFIED" &&
        modelIdSource?.verificationDate) {
      problems.push(`${modelKey}: unverified model ID must not have a verification date.`);
    }
  }

  return {
    valid: problems.length === 0,
    problems
  };
}
