"use client";

import { useReducer, useEffect, useMemo, useState } from "react";
import {
  calculateBaseCost,
  calculateBatchScenario,
  calculateCacheScenario,
  type CostEngineWorkload,
  type CacheScenarioInput,
  type PricingPeriod,
} from "./lib/cost-engine";
import {
  getPricingForModel,
  getCatalogOptionsByProvider,
  type ProviderName,
} from "./lib/pricing";

type Workload = {
  id: string;
  provider: string;
  model: string;
  monthlyRequests: number;
  avgInputTokens: number;
  avgOutputTokens: number;
  taskType: string;
  qualityRequirement: string;
  repeatedPrefixShare: number;
  batchEligible: number;
  cacheReadTokensPerRequest: number;
  cacheWriteTokensPerRequest: number;
  retentionWindow?: string;
  pricingPeriod?: PricingPeriod;
};

type TextWorkloadField =
  | "provider"
  | "model"
  | "taskType"
  | "qualityRequirement"
  | "retentionWindow"
  | "pricingPeriod";

type NumericField =
  | "monthlyRequests"
  | "avgInputTokens"
  | "avgOutputTokens"
  | "repeatedPrefixShare"
  | "batchEligible"
  | "cacheReadTokensPerRequest"
  | "cacheWriteTokensPerRequest";

type FieldErrors = Record<string, string>;
type NumericDrafts = Partial<Record<NumericField, string>>;
type DraftsByWorkload = Record<string, NumericDrafts>;

const providers = ["OpenAI", "Anthropic", "Google Gemini", "Mistral", "DeepSeek", "Groq"] as const;
const taskTypes = ["Chat", "Classification/Extraction", "Summarization", "Code Generation", "RAG/Q&A", "Agentic/Multi-step"] as const;
const qualityRequirements = ["Must stay frontier", "Good enough is fine", "Cheapest that works"] as const;

type Provider = (typeof providers)[number];
type TaskType = (typeof taskTypes)[number];
type QualityRequirement = (typeof qualityRequirements)[number];

const STORAGE_KEY = "workloads";
const STORAGE_VERSION = 1;

const NUMERIC_FIELDS: NumericField[] = [
  "monthlyRequests",
  "avgInputTokens",
  "avgOutputTokens",
  "repeatedPrefixShare",
  "batchEligible",
  "cacheReadTokensPerRequest",
  "cacheWriteTokensPerRequest",
];

const PERCENTAGE_FIELDS: ReadonlySet<NumericField> = new Set<NumericField>([
  "repeatedPrefixShare",
  "batchEligible",
]);

const NUMERIC_BOUNDS: Record<NumericField, { min: number; max?: number }> = {
  monthlyRequests: { min: 0 },
  avgInputTokens: { min: 0 },
  avgOutputTokens: { min: 0 },
  repeatedPrefixShare: { min: 0, max: 100 },
  batchEligible: { min: 0, max: 100 },
  cacheReadTokensPerRequest: { min: 0 },
  cacheWriteTokensPerRequest: { min: 0 },
};

type StoredWorkload = {
  id: string;
  provider: string;
  model: string;
  monthlyRequests: number;
  avgInputTokens: number;
  avgOutputTokens: number;
  taskType: string;
  qualityRequirement: string;
  repeatedPrefixShare: number;
  batchEligible: number;
  cacheReadTokensPerRequest?: number;
  cacheWriteTokensPerRequest?: number;
  retentionWindow?: string;
  pricingPeriod?: PricingPeriod;
};

type StoredForm = {
  v: number;
  workloads: Workload[];
  drafts: DraftsByWorkload;
};

function createEmptyWorkload(): Workload {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    provider: "",
    model: "",
    monthlyRequests: 0,
    avgInputTokens: 0,
    avgOutputTokens: 0,
    taskType: taskTypes[0],
    qualityRequirement: qualityRequirements[0],
    repeatedPrefixShare: 0,
    batchEligible: 0,
    cacheReadTokensPerRequest: 0,
    cacheWriteTokensPerRequest: 0,
  };
}

function isSupportedProvider(value: unknown): value is Provider {
  return typeof value === "string" && (providers as readonly string[]).includes(value);
}

function isSupportedTaskType(value: unknown): value is TaskType {
  return typeof value === "string" && (taskTypes as readonly string[]).includes(value);
}

function isSupportedQuality(value: unknown): value is QualityRequirement {
  return typeof value === "string" && (qualityRequirements as readonly string[]).includes(value);
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

/**
 * Lenient structural validation for stored workloads.
 * Only checks types and finite numerics — incomplete values (empty provider,
 * blank model, etc.) are allowed so that a partially filled form survives reload.
 * New fields (cache tokens, retention window, pricing period) are optional for
 * localStorage version 1 compatibility with previously saved data.
 */
function isStoredWorkload(value: unknown): value is StoredWorkload {
  if (typeof value !== "object" || value === null) return false;
  const obj = value as Record<string, unknown>;
  if (typeof obj.id !== "string" || obj.id === "") return false;
  if (typeof obj.provider !== "string") return false;
  if (typeof obj.model !== "string") return false;
  if (!isSupportedTaskType(obj.taskType)) return false;
  if (!isSupportedQuality(obj.qualityRequirement)) return false;
  if (!isFiniteNumber(obj.monthlyRequests)) return false;
  if (!isFiniteNumber(obj.avgInputTokens)) return false;
  if (!isFiniteNumber(obj.avgOutputTokens)) return false;
  if (!isFiniteNumber(obj.repeatedPrefixShare)) return false;
  if (!isFiniteNumber(obj.batchEligible)) return false;

  // Optional fields added in the dashboard iteration — validate if present.
  if (obj.cacheReadTokensPerRequest !== undefined && !isFiniteNumber(obj.cacheReadTokensPerRequest)) return false;
  if (obj.cacheWriteTokensPerRequest !== undefined && !isFiniteNumber(obj.cacheWriteTokensPerRequest)) return false;
  if (obj.retentionWindow !== undefined && typeof obj.retentionWindow !== "string") return false;
  if (
    obj.pricingPeriod !== undefined &&
    obj.pricingPeriod !== "peak" &&
    obj.pricingPeriod !== "off-peak"
  ) {
    return false;
  }

  return true;
}

function storedWorkloadToWorkload(obj: StoredWorkload): Workload {
  return {
    id: obj.id,
    provider: obj.provider,
    model: obj.model,
    monthlyRequests: obj.monthlyRequests,
    avgInputTokens: obj.avgInputTokens,
    avgOutputTokens: obj.avgOutputTokens,
    taskType: obj.taskType,
    qualityRequirement: obj.qualityRequirement,
    repeatedPrefixShare: obj.repeatedPrefixShare,
    batchEligible: obj.batchEligible,
    cacheReadTokensPerRequest: obj.cacheReadTokensPerRequest ?? 0,
    cacheWriteTokensPerRequest: obj.cacheWriteTokensPerRequest ?? 0,
    retentionWindow: obj.retentionWindow,
    pricingPeriod: obj.pricingPeriod,
  };
}

function parseStoredForm(raw: string): StoredForm | null {
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return null;
  }
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return null;
  const obj = parsed as Record<string, unknown>;
  if (obj.v !== STORAGE_VERSION) return null;
  const workloads = obj.workloads;
  const drafts = obj.drafts;
  if (!Array.isArray(workloads) || workloads.length === 0) return null;
  if (!workloads.every(isStoredWorkload)) return null;
  if (!drafts || typeof drafts !== "object" || Array.isArray(drafts)) return null;

  const cleanDrafts: DraftsByWorkload = {};
  for (const [key, val] of Object.entries(drafts as Record<string, unknown>)) {
    if (typeof val !== "object" || val === null) continue;
    const drEntry = val as Record<string, unknown>;
    const clean: NumericDrafts = {};
    for (const field of NUMERIC_FIELDS) {
      if (typeof drEntry[field] === "string") clean[field] = drEntry[field];
    }
    cleanDrafts[key] = clean;
  }

  return {
    v: STORAGE_VERSION,
    workloads: (workloads as StoredWorkload[]).map(storedWorkloadToWorkload),
    drafts: cleanDrafts,
  };
}

type NumericParse = { ok: boolean; value: number };

/**
 * Parses a raw numeric input. Negative numbers and values above 100 are preserved
 * (not clamped) so validation can flag them. Empty or incomplete input maps to 0
 * with ok = true so the stored value never becomes NaN.
 */
function parseNumericDraft(raw: string): NumericParse {
  const trimmed = raw.trim();
  if (trimmed === "") return { ok: true, value: 0 };
  const n = Number(trimmed);
  if (!Number.isFinite(n)) return { ok: false, value: 0 };
  return { ok: true, value: n };
}

function validateWorkload(
  w: Workload,
  drafts?: NumericDrafts
): FieldErrors {
  const errors: FieldErrors = {};
  if (!isSupportedProvider(w.provider)) {
    errors.provider = "Please select a provider.";
  }
  if (w.model.trim() === "") {
    errors.model = "Model name is required.";
  }
  if (!isSupportedTaskType(w.taskType)) {
    errors.taskType = "Please select a task type.";
  }
  if (!isSupportedQuality(w.qualityRequirement)) {
    errors.qualityRequirement = "Please select a quality requirement.";
  }
  for (const field of NUMERIC_FIELDS) {
    const raw = drafts?.[field];
    if (raw !== undefined && raw.trim() === "") {
      errors[field] = "This field is required.";
      continue;
    }
    const parsed = raw === undefined ? { ok: true, value: w[field] } : parseNumericDraft(raw);
    if (!parsed.ok) {
      errors[field] = "Enter a valid number.";
      continue;
    }
    const bounds = NUMERIC_BOUNDS[field];
    const outOfRange =
      parsed.value < bounds.min || (bounds.max !== undefined && parsed.value > bounds.max);
    if (outOfRange) {
      errors[field] = PERCENTAGE_FIELDS.has(field)
        ? "This percentage must be between 0 and 100."
        : "This value must be a non-negative number.";
    }
  }
  return errors;
}

function allWorkloadsValid(
  workloads: Workload[],
  drafts: DraftsByWorkload
): boolean {
  return workloads.every((w) => Object.keys(validateWorkload(w, drafts[w.id])).length === 0);
}

type State = {
  workloads: Workload[];
  drafts: DraftsByWorkload;
  initialized: boolean;
};

type Action =
  | { type: "init"; payload: { workloads: Workload[]; drafts: DraftsByWorkload } }
  | { type: "updateText"; payload: { id: string; field: TextWorkloadField; value: string } }
  | { type: "updateNumericDraft"; payload: { id: string; field: NumericField; raw: string; parsed: number } }
  | { type: "addWorkload" }
  | { type: "importAIWorkloads"; payload: { workloads: Workload[]; drafts: DraftsByWorkload } }
  | { type: "removeWorkload"; payload: { id: string } };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "init":
      return {
        ...state,
        workloads: action.payload.workloads,
        drafts: action.payload.drafts,
        initialized: true,
      };
    case "updateText": {
      const { id, field, value } = action.payload;
      let nextWorkloads = state.workloads.map((w) =>
        w.id === id ? { ...w, [field]: value } : w
      );

      // When the provider changes, reset model and dependent fields so the
      // user picks a valid model for the new provider.
      if (field === "provider") {
        nextWorkloads = nextWorkloads.map((w) =>
          w.id === id
            ? { ...w, model: "", retentionWindow: undefined, pricingPeriod: undefined }
            : w
        );
      }

      return {
        ...state,
        workloads: nextWorkloads,
      };
    }
    case "updateNumericDraft": {
      const { id, field, raw, parsed } = action.payload;
      return {
        ...state,
        workloads: state.workloads.map((w) =>
          w.id === id ? { ...w, [field]: parsed } : w
        ),
        drafts: {
          ...state.drafts,
          [id]: {
            ...(state.drafts[id] ?? {}),
            [field]: raw,
          },
        },
      };
    }
    case "addWorkload":
      return {
        ...state,
        workloads: [...state.workloads, createEmptyWorkload()],
      };
    case "importAIWorkloads":
      return {
        ...state,
        workloads: [...state.workloads, ...action.payload.workloads],
        drafts: {
          ...state.drafts,
          ...action.payload.drafts,
        },
      };
    case "removeWorkload": {
      const { id } = action.payload;
      const nextDrafts = { ...state.drafts };
      delete nextDrafts[id];
      return {
        ...state,
        workloads: state.workloads.filter((w) => w.id !== id),
        drafts: nextDrafts,
      };
    }
    default:
      return state;
  }
}

export default function Home() {
  const [state, dispatch] = useReducer(reducer, {
    workloads: [],
    drafts: {},
    initialized: false,
  });
  const [isGeneratingReport, setIsGeneratingReport] = useState(false);
  const [reportError, setReportError] = useState("");

  const [leadName, setLeadName] = useState("");
  const [leadEmail, setLeadEmail] = useState("");
  const [leadConsent, setLeadConsent] = useState(false);
  const [leadWebsite, setLeadWebsite] = useState("");
  const [isSubmittingLead, setIsSubmittingLead] = useState(false);
  const [leadMessage, setLeadMessage] = useState("");
  const [leadError, setLeadError] = useState("");


  useEffect(() => {
    let mounted = true;
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      let workloads: Workload[] = [createEmptyWorkload()];
      let drafts: DraftsByWorkload = {};
      if (stored !== null) {
        const parsed = parseStoredForm(stored);
        if (parsed) {
          workloads = parsed.workloads;
          drafts = parsed.drafts;
        }
      }
      if (mounted) {
        dispatch({ type: "init", payload: { workloads, drafts } });
      }
    } catch {
      // localStorage read failure (e.g. disabled or unavailable): start clean.
      if (mounted) {
        dispatch({ type: "init", payload: { workloads: [createEmptyWorkload()], drafts: {} } });
      }
    }
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (!state.initialized) return;
    try {
      const payload: StoredForm = {
        v: STORAGE_VERSION,
        workloads: state.workloads,
        drafts: state.drafts,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Storage unavailable or full; persistence is best-effort.
    }
  }, [state.workloads, state.drafts, state.initialized]);

  const updateTextWorkload = (
    id: string,
    field: TextWorkloadField,
    value: string
  ): void => {
    dispatch({ type: "updateText", payload: { id, field, value } });
  };

  const updateNumericDraft = (
    id: string,
    field: NumericField,
    raw: string
  ): void => {
    const parsed = parseNumericDraft(raw);
    dispatch({
      type: "updateNumericDraft",
      payload: { id, field, raw, parsed: parsed.value },
    });
  };

  const addWorkload = (): void => {
    dispatch({ type: "addWorkload" });
  };

  const removeWorkload = (id: string): void => {
    dispatch({ type: "removeWorkload", payload: { id } });
  };

  const draftValue = (w: Workload, field: NumericField): string =>
    state.drafts[w.id]?.[field] ?? String(w[field]);

  // Per-workload calculation results and metadata.
  const workloadResults = useMemo(() => {
    return state.workloads.map((w) => {
      const optionsByProvider = getCatalogOptionsByProvider();
      const modelOptions = w.provider
        ? (optionsByProvider[w.provider as ProviderName] ?? [])
        : [];

      const record = w.provider && w.model
        ? getPricingForModel(w.provider as ProviderName, w.model)
        : undefined;

      const isPeakOffPeak = record?.pricing.variant === "peak-off-peak";
      const cacheWriteTiers =
        record?.pricing.variant === "standard" && record.pricing.cacheWrite
          ? record.pricing.cacheWrite.tiers
          : [];

      const engineWorkload: CostEngineWorkload = {
        provider: w.provider as ProviderName,
        model: w.model,
        monthlyRequests: w.monthlyRequests,
        avgInputTokens: w.avgInputTokens,
        avgOutputTokens: w.avgOutputTokens,
        repeatedPrefixShare: w.repeatedPrefixShare,
        batchEligible: w.batchEligible,
      };

      const baseResult = calculateBaseCost(engineWorkload, w.pricingPeriod);

      const cacheInput: CacheScenarioInput = {
        cacheReadTokensPerRequest: w.cacheReadTokensPerRequest,
        cacheWriteTokensPerRequest: w.cacheWriteTokensPerRequest,
        cacheWriteRetentionWindow: w.retentionWindow,
      };

      const batchResult =
        w.batchEligible > 0
          ? calculateBatchScenario(engineWorkload, w.pricingPeriod)
          : null;

      const cacheResult =
        w.repeatedPrefixShare > 0
          ? calculateCacheScenario(engineWorkload, cacheInput, w.pricingPeriod)
          : null;

      return {
        workload: w,
        modelOptions,
        record,
        isPeakOffPeak,
        cacheWriteTiers,
        baseResult,
        batchResult,
        cacheResult,
      };
    });
  }, [state.workloads]);

  // Aggregated dashboard totals across all workloads.
  const totals = useMemo(() => {
    const workloadCount = workloadResults.length;
    let totalMonthlyBase = 0;
    let totalAnnualBase = 0;
    let totalBatchMonthlySavings = 0;
    let totalBatchAnnualSavings = 0;
    let totalCacheMonthlySavings = 0;
    let totalCacheAnnualSavings = 0;

    // Completeness flags: a total is "complete" only when at least one workload
    // exists and every relevant workload has a verified, non-null result.
    let baseComplete = workloadCount > 0;
    let batchComplete = workloadCount > 0;
    let cacheComplete = workloadCount > 0;

    for (const result of workloadResults) {
      const w = result.workload;

      // Base: every workload must have an available base result with non-null costs.
      if (
        result.baseResult.status !== "available" ||
        result.baseResult.monthlyCost === null ||
        result.baseResult.annualCost === null
      ) {
        baseComplete = false;
      } else {
        totalMonthlyBase += result.baseResult.monthlyCost;
        totalAnnualBase += result.baseResult.annualCost;
      }

      // Batch: only workloads with batchEligible > 0 contribute.
      if (w.batchEligible > 0) {
        if (
          result.batchResult?.status !== "available" ||
          result.batchResult.monthlySavings === null ||
          result.batchResult.annualSavings === null
        ) {
          batchComplete = false;
        } else {
          totalBatchMonthlySavings += result.batchResult.monthlySavings;
          totalBatchAnnualSavings += result.batchResult.annualSavings;
        }
      }

      // Cache: only workloads with repeatedPrefixShare > 0 contribute.
      if (w.repeatedPrefixShare > 0) {
        if (
          result.cacheResult?.status !== "available" ||
          result.cacheResult.monthlySavings === null ||
          result.cacheResult.annualSavings === null
        ) {
          cacheComplete = false;
        } else {
          totalCacheMonthlySavings += result.cacheResult.monthlySavings;
          totalCacheAnnualSavings += result.cacheResult.annualSavings;
        }
      }
    }

    return {
      totalMonthlyBase,
      totalAnnualBase,
      baseComplete,
      totalBatchMonthlySavings,
      totalBatchAnnualSavings,
      batchComplete,
      totalCacheMonthlySavings,
      totalCacheAnnualSavings,
      cacheComplete,
    };
  }, [workloadResults]);

  const formIsValid = allWorkloadsValid(state.workloads, state.drafts);
  const disabled = !state.initialized;

  const handleLeadSubmit = async (event: React.FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    setIsSubmittingLead(true);
    setLeadMessage("");
    setLeadError("");

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: leadName,
          email: leadEmail,
          consent: leadConsent,
          website: leadWebsite,
        }),
      });

      const data: { error?: string; message?: string } = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to submit your details.");
      }

      setLeadMessage("Thank you! Your details have been submitted successfully.");
      setLeadName("");
      setLeadEmail("");
      setLeadConsent(false);
      setLeadWebsite("");
    } catch (error) {
      setLeadError(error instanceof Error ? error.message : "Something went wrong.");
    } finally {
      setIsSubmittingLead(false);
    }
  };

  const handleGenerateReport = async (): Promise<void> => {
    if (!state.initialized || state.workloads.length === 0 || !formIsValid) {
      setReportError("Please complete and correct all workload fields first.");
      return;
    }

    setIsGeneratingReport(true);
    setReportError("");

    try {
      const response = await fetch("/api/reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          workloads: state.workloads.map((w) => ({
            provider: w.provider,
            model: w.model,
            monthlyRequests: w.monthlyRequests,
            avgInputTokens: w.avgInputTokens,
            avgOutputTokens: w.avgOutputTokens,
            repeatedPrefixShare: w.repeatedPrefixShare,
            batchEligible: w.batchEligible,
            taskType: w.taskType,
            qualityRequirement: w.qualityRequirement,
            cacheReadTokensPerRequest: w.cacheReadTokensPerRequest,
            cacheWriteTokensPerRequest: w.cacheWriteTokensPerRequest,
            retentionWindow: w.retentionWindow,
            pricingPeriod: w.pricingPeriod,
          })),
        }),
      });

      const data: {
        url?: string;
        error?: string;
        errors?: Array<{ message: string }>;
      } = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error ||
          data.errors?.map((item) => item.message).join(", ") ||
          "Failed to generate report."
        );
      }

      if (!data.url || !data.url.startsWith("/report/")) {
        throw new Error("The server returned an invalid report URL.");
      }

      window.location.href = data.url;
    } catch (error) {
      setReportError(
        error instanceof Error ? error.message : "Something went wrong."
      );
      setIsGeneratingReport(false);
    }
  };

  return (
    <main className="container mx-auto p-6 max-w-6xl bg-zinc-50 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-2">LLM Cost Optimizer</h1>
      <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-6">
        Enter workload details below to see base, batch, and cache cost estimates.
      </p>
      {!state.initialized && (
        <p className="text-sm text-zinc-500 dark:text-zinc-500 mb-4">
          Loading…
        </p>
      )}
      {state.workloads.length === 0 && state.initialized && (
        <p className="text-sm text-amber-700 dark:text-amber-400 mb-4">
          Add a workload to get started.
        </p>
      )}
      <div className="space-y-4">
        {state.workloads.map((w, index) => {
          const fieldErrors = validateWorkload(w, state.drafts[w.id]);
          const inputId = (field: string) => `workload-${w.id}-${field}`;
          const errorId = (field: string) => `${inputId(field)}-error`;
          const result = workloadResults[index];
          return (
            <section key={w.id} aria-labelledby={`workload-${w.id}-heading`} className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-3 p-3 bg-zinc-100 dark:bg-zinc-800 rounded-lg shadow-sm border border-zinc-300 dark:border-zinc-600">
              <h2 id={`workload-${w.id}-heading`} className="sr-only">
                Workload {index + 1}
              </h2>

              <div>
                <label htmlFor={inputId("provider")} className="block text-xs font-medium mb-1">
                  Provider *
                </label>
                <select
                  id={inputId("provider")}
                  value={w.provider}
                  onChange={(e) =>
                    updateTextWorkload(w.id, "provider", e.target.value)
                  }
                  disabled={disabled}
                  aria-invalid={Boolean(fieldErrors.provider)}
                  aria-describedby={fieldErrors.provider ? errorId("provider") : undefined}
                  className="p-1 border rounded w-full bg-white text-zinc-900 dark:bg-zinc-900 dark:text-white border-zinc-300 dark:border-zinc-600"
                >
                  <option value="">Select Provider</option>
                  {providers.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
                {fieldErrors.provider && (
                  <p id={errorId("provider")} className="mt-1 text-xs text-red-600 dark:text-red-400">
                    {fieldErrors.provider}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor={inputId("model")} className="block text-xs font-medium mb-1">
                  Model *
                </label>
                <select
                  id={inputId("model")}
                  value={w.model}
                  onChange={(e) => updateTextWorkload(w.id, "model", e.target.value)}
                  disabled={disabled}
                  aria-invalid={Boolean(fieldErrors.model)}
                  aria-describedby={fieldErrors.model ? errorId("model") : undefined}
                  className="p-1 border rounded w-full bg-white text-zinc-900 dark:bg-zinc-900 dark:text-white border-zinc-300 dark:border-zinc-600"
                >
                  <option value="">Select Model</option>
                  {result.modelOptions.map((opt) => (
                    <option key={opt.modelId} value={opt.modelId}>
                      {opt.modelId}
                      {opt.standardPricingStatus === "UNVERIFIED" && (
                        <span className="text-xs text-amber-500"> (unverified pricing)</span>
                      )}
                    </option>
                  ))}
                </select>
                {fieldErrors.model && (
                  <p id={errorId("model")} className="mt-1 text-xs text-red-600 dark:text-red-400">
                    {fieldErrors.model}
                  </p>
                )}
                {w.provider && !w.model && !fieldErrors.model && (
                  <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                    Choose a model from the catalog above.
                  </p>
                )}
                {w.model &&
                  result.record &&
                  result.record.metadata.pricingCoverage.standard === "UNVERIFIED" && (
                  <p className="mt-1 text-xs text-amber-600 dark:text-amber-400">
                    Standard pricing is unverified — cost calculations unavailable.
                  </p>
                )}
              </div>

              {result.isPeakOffPeak && (
                <div>
                  <label htmlFor={inputId("pricingPeriod")} className="block text-xs font-medium mb-1">
                    Pricing Period *
                  </label>
                  <select
                    id={inputId("pricingPeriod")}
                    value={w.pricingPeriod ?? "peak"}
                    onChange={(e) =>
                      updateTextWorkload(w.id, "pricingPeriod", e.target.value as "peak" | "off-peak")
                    }
                    disabled={disabled}
                    className="p-1 border rounded w-full"
                  >
                    <option value="peak">Peak</option>
                    <option value="off-peak">Off-peak</option>
                  </select>
                </div>
              )}

              <div>
                <label htmlFor={inputId("monthlyRequests")} className="block text-xs font-medium mb-1">
                  Monthly requests *
                </label>
                <input
                  id={inputId("monthlyRequests")}
                  type="number"
                  min={0}
                  step="1"
                  value={draftValue(w, "monthlyRequests")}
                  onChange={(e) => updateNumericDraft(w.id, "monthlyRequests", e.target.value)}
                  disabled={disabled}
                  aria-invalid={Boolean(fieldErrors.monthlyRequests)}
                  aria-describedby={fieldErrors.monthlyRequests ? errorId("monthlyRequests") : undefined}
                  className="p-1 border rounded w-full"
                />
                {fieldErrors.monthlyRequests && (
                  <p id={errorId("monthlyRequests")} className="mt-1 text-xs text-red-600 dark:text-red-400">
                    {fieldErrors.monthlyRequests}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor={inputId("avgInputTokens")} className="block text-xs font-medium mb-1">
                  Average input tokens *
                </label>
                <input
                  id={inputId("avgInputTokens")}
                  type="number"
                  min={0}
                  step="1"
                  value={draftValue(w, "avgInputTokens")}
                  onChange={(e) => updateNumericDraft(w.id, "avgInputTokens", e.target.value)}
                  disabled={disabled}
                  aria-invalid={Boolean(fieldErrors.avgInputTokens)}
                  aria-describedby={fieldErrors.avgInputTokens ? errorId("avgInputTokens") : undefined}
                  className="p-1 border rounded w-full"
                />
                {fieldErrors.avgInputTokens && (
                  <p id={errorId("avgInputTokens")} className="mt-1 text-xs text-red-600 dark:text-red-400">
                    {fieldErrors.avgInputTokens}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor={inputId("avgOutputTokens")} className="block text-xs font-medium mb-1">
                  Average output tokens *
                </label>
                <input
                  id={inputId("avgOutputTokens")}
                  type="number"
                  min={0}
                  step="1"
                  value={draftValue(w, "avgOutputTokens")}
                  onChange={(e) => updateNumericDraft(w.id, "avgOutputTokens", e.target.value)}
                  disabled={disabled}
                  aria-invalid={Boolean(fieldErrors.avgOutputTokens)}
                  aria-describedby={fieldErrors.avgOutputTokens ? errorId("avgOutputTokens") : undefined}
                  className="p-1 border rounded w-full"
                />
                {fieldErrors.avgOutputTokens && (
                  <p id={errorId("avgOutputTokens")} className="mt-1 text-xs text-red-600 dark:text-red-400">
                    {fieldErrors.avgOutputTokens}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor={inputId("cacheReadTokensPerRequest")} className="block text-xs font-medium mb-1">
                  Cache read tokens per request
                </label>
                <input
                  id={inputId("cacheReadTokensPerRequest")}
                  type="number"
                  min={0}
                  step="1"
                  value={draftValue(w, "cacheReadTokensPerRequest")}
                  onChange={(e) =>
                    updateNumericDraft(w.id, "cacheReadTokensPerRequest", e.target.value)
                  }
                  disabled={disabled}
                  aria-invalid={Boolean(fieldErrors.cacheReadTokensPerRequest)}
                  aria-describedby={fieldErrors.cacheReadTokensPerRequest ? errorId("cacheReadTokensPerRequest") : undefined}
                  className="p-1 border rounded w-full"
                />
                {fieldErrors.cacheReadTokensPerRequest && (
                  <p id={errorId("cacheReadTokensPerRequest")} className="mt-1 text-xs text-red-600 dark:text-red-400">
                    {fieldErrors.cacheReadTokensPerRequest}
                  </p>
                )}
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                  Tokens read from cache on each request.
                </p>
              </div>

              <div>
                <label htmlFor={inputId("cacheWriteTokensPerRequest")} className="block text-xs font-medium mb-1">
                  Cache write tokens per request
                </label>
                <input
                  id={inputId("cacheWriteTokensPerRequest")}
                  type="number"
                  min={0}
                  step="1"
                  value={draftValue(w, "cacheWriteTokensPerRequest")}
                  onChange={(e) =>
                    updateNumericDraft(w.id, "cacheWriteTokensPerRequest", e.target.value)
                  }
                  disabled={disabled}
                  aria-invalid={Boolean(fieldErrors.cacheWriteTokensPerRequest)}
                  aria-describedby={fieldErrors.cacheWriteTokensPerRequest ? errorId("cacheWriteTokensPerRequest") : undefined}
                  className="p-1 border rounded w-full"
                />
                {fieldErrors.cacheWriteTokensPerRequest && (
                  <p id={errorId("cacheWriteTokensPerRequest")} className="mt-1 text-xs text-red-600 dark:text-red-400">
                    {fieldErrors.cacheWriteTokensPerRequest}
                  </p>
                )}
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                  Tokens written to cache on each request.
                </p>
              </div>

              {result.cacheWriteTiers.length > 0 && (
                <div>
                  <label htmlFor={inputId("retentionWindow")} className="block text-xs font-medium mb-1">
                    Cache write retention window
                  </label>
                  <select
                    id={inputId("retentionWindow")}
                    value={w.retentionWindow ?? ""}
                    onChange={(e) =>
                      updateTextWorkload(w.id, "retentionWindow", e.target.value)
                    }
                    disabled={disabled}
                    className="p-1 border rounded w-full"
                  >
                    <option value="">Select retention window</option>
                    {result.cacheWriteTiers.map((tier) => (
                      <option key={tier.retentionWindow} value={tier.retentionWindow}>
                        {tier.retentionWindow} — ${tier.pricePer1M}/1M tokens
                      </option>
                    ))}
                  </select>
                  {w.cacheWriteTokensPerRequest > 0 && !w.retentionWindow && (
                    <p className="mt-1 text-xs text-amber-600 dark:text-amber-400">
                      Retention window is required for cache-write pricing.
                    </p>
                  )}
                </div>
              )}

              <div>
                <label htmlFor={inputId("taskType")} className="block text-xs font-medium mb-1">
                  Task type *
                </label>
                <select
                  id={inputId("taskType")}
                  value={w.taskType}
                  onChange={(e) => updateTextWorkload(w.id, "taskType", e.target.value)}
                  disabled={disabled}
                  className="p-1 border rounded w-full bg-white text-zinc-900 dark:bg-zinc-900 dark:text-white border-zinc-300 dark:border-zinc-600"
                >
                  <option value="">Select task type</option>
                  {taskTypes.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor={inputId("qualityRequirement")} className="block text-xs font-medium mb-1">
                  Quality requirement *
                </label>
                <select
                  id={inputId("qualityRequirement")}
                  value={w.qualityRequirement}
                  onChange={(e) => updateTextWorkload(w.id, "qualityRequirement", e.target.value)}
                  disabled={disabled}
                  className="p-1 border rounded w-full bg-white text-zinc-900 dark:bg-zinc-900 dark:text-white border-zinc-300 dark:border-zinc-600"
                >
                  <option value="">Select quality requirement</option>
                  {qualityRequirements.map((q) => (
                    <option key={q} value={q}>
                      {q}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor={inputId("repeatedPrefixShare")} className="block text-xs font-medium mb-1">
                  Repeated Prefix (%) *
                </label>
                <input
                  id={inputId("repeatedPrefixShare")}
                  type="number"
                  min={0}
                  max={100}
                  step="1"
                  value={draftValue(w, "repeatedPrefixShare")}
                  onChange={(e) => updateNumericDraft(w.id, "repeatedPrefixShare", e.target.value)}
                  disabled={disabled}
                  aria-invalid={Boolean(fieldErrors.repeatedPrefixShare)}
                  aria-describedby={fieldErrors.repeatedPrefixShare ? errorId("repeatedPrefixShare") : undefined}
                  className="p-1 border rounded w-full"
                />
                {fieldErrors.repeatedPrefixShare && (
                  <p id={errorId("repeatedPrefixShare")} className="mt-1 text-xs text-red-600 dark:text-red-400">
                    {fieldErrors.repeatedPrefixShare}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor={inputId("batchEligible")} className="block text-xs font-medium mb-1">
                  Requests that can wait 24 hours (%) *
                </label>
                <input
                  id={inputId("batchEligible")}
                  type="number"
                  min={0}
                  max={100}
                  step="1"
                  value={draftValue(w, "batchEligible")}
                  onChange={(e) => updateNumericDraft(w.id, "batchEligible", e.target.value)}
                  disabled={disabled}
                  aria-invalid={Boolean(fieldErrors.batchEligible)}
                  aria-describedby={fieldErrors.batchEligible ? errorId("batchEligible") : undefined}
                  className="p-1 border rounded w-full"
                />
                {fieldErrors.batchEligible && (
                  <p id={errorId("batchEligible")} className="mt-1 text-xs text-red-600 dark:text-red-400">
                    {fieldErrors.batchEligible}
                  </p>
                )}
              </div>

              <button
                onClick={() => removeWorkload(w.id)}
                disabled={disabled}
                className="text-red-500 hover:text-red-600 mt-1"
              >
                Remove
              </button>
            </section>
          );
        })}
        <button
          onClick={addWorkload}
          disabled={disabled}
          className="flex items-center gap-2 mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm"
        >
          Add Workload
        </button>
      </div>

      {state.initialized && state.workloads.length > 0 && (
        <>
          <p className="mt-4 text-sm text-zinc-600 dark:text-zinc-400">
            Form {formIsValid ? "is valid" : "has validation errors"}.
          </p>

          <section className="mt-8 p-4 bg-white dark:bg-zinc-800 rounded-lg border border-zinc-300 dark:border-zinc-600 shadow-sm">
            <h2 className="text-lg font-bold mb-4">Cost Dashboard</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              <div className="p-3 bg-zinc-100 dark:bg-zinc-700 rounded-lg">
                <p className="text-xs text-zinc-500 dark:text-zinc-400">Total monthly base cost</p>
                <p className="text-lg font-mono font-bold">
                  {totals.baseComplete ? `$${totals.totalMonthlyBase.toFixed(2)}` : "—"}
                </p>
              </div>
              <div className="p-3 bg-zinc-100 dark:bg-zinc-700 rounded-lg">
                <p className="text-xs text-zinc-500 dark:text-zinc-400">Total annual base cost</p>
                <p className="text-lg font-mono font-bold">
                  {totals.baseComplete ? `$${totals.totalAnnualBase.toFixed(2)}` : "—"}
                </p>
              </div>
              <div className="p-3 bg-zinc-100 dark:bg-zinc-700 rounded-lg">
                <p className="text-xs text-zinc-500 dark:text-zinc-400">Total monthly batch savings</p>
                <p className="text-lg font-mono font-bold text-green-600 dark:text-green-400">
                  {totals.batchComplete ? `$${totals.totalBatchMonthlySavings.toFixed(2)}` : "—"}
                </p>
              </div>
              <div className="p-3 bg-zinc-100 dark:bg-zinc-700 rounded-lg">
                <p className="text-xs text-zinc-500 dark:text-zinc-400">Total monthly cache savings</p>
                <p className="text-lg font-mono font-bold text-green-600 dark:text-green-400">
                  {totals.cacheComplete ? `$${totals.totalCacheMonthlySavings.toFixed(2)}` : "—"}
                </p>
              </div>
            </div>

            <div className="w-full overflow-x-auto">
            <table className="min-w-[850px] w-full text-left border-collapse border border-zinc-300 dark:border-zinc-600">
              <thead>
                <tr className="bg-zinc-200 dark:bg-zinc-700">
                  <th className="p-2 text-xs font-medium border-b border-zinc-300 dark:border-zinc-600">Provider</th>
                  <th className="p-2 text-xs font-medium border-b border-zinc-300 dark:border-zinc-600">Model</th>
                  <th className="p-2 text-xs font-medium border-b border-zinc-300 dark:border-zinc-600">Base monthly</th>
                  <th className="p-2 text-xs font-medium border-b border-zinc-300 dark:border-zinc-600">Base annual</th>
                  <th className="p-2 text-xs font-medium border-b border-zinc-300 dark:border-zinc-600">Batch monthly savings</th>
                  <th className="p-2 text-xs font-medium border-b border-zinc-300 dark:border-zinc-600">Cache monthly savings</th>
                  <th className="p-2 text-xs font-medium border-b border-zinc-300 dark:border-zinc-600">Status</th>
                </tr>
              </thead>
              <tbody>
                {workloadResults.map((result) => {
                  const w = result.workload;
                  const base = result.baseResult;
                  const batch = result.batchResult;
                  const cache = result.cacheResult;
                  const fieldErrors = validateWorkload(w, state.drafts[w.id]);

                  const hasErrors = Object.keys(fieldErrors).length > 0;

                  let statusText: string;
                  if (hasErrors) {
                    statusText = "Validation errors";
                  } else if (base.status === "unavailable") {
                    statusText = "Pricing unavailable";
                  } else if (base.status === "invalid") {
                    statusText = "Invalid input";
                  } else {
                    statusText = "Calculated";
                  }

                  return (
                    <tr key={w.id} className="border-b border-zinc-300 dark:border-zinc-600">
                      <td className="p-2 text-xs">{w.provider}</td>
                      <td className="p-2 text-xs">{w.model}</td>
                      <td className="p-2 text-xs font-mono">
                        {base.status === "available" && base.monthlyCost !== null ? `$${base.monthlyCost.toFixed(2)}` : "—"}
                      </td>
                      <td className="p-2 text-xs font-mono">
                        {base.status === "available" && base.annualCost !== null ? `$${base.annualCost.toFixed(2)}` : "—"}
                      </td>
                      <td className="p-2 text-xs font-mono">
                        {batch?.status === "available" && batch?.monthlySavings !== null
                          ? `$${batch.monthlySavings.toFixed(2)}`
                          : batch?.status === "unavailable"
                            ? "N/A"
                            : "—"}
                      </td>
                      <td className="p-2 text-xs font-mono">
                        {cache?.status === "available" && cache?.monthlySavings !== null
                          ? `$${cache.monthlySavings.toFixed(2)}`
                          : cache?.status === "unavailable"
                            ? "N/A"
                            : "—"}
                      </td>
                      <td className="p-2 text-xs font-medium">{statusText}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            </div>

            {workloadResults.some((r) => r.baseResult.status === "unavailable") && (
              <p className="mt-3 text-xs text-amber-600 dark:text-amber-400">
                Some workloads show &quot;Pricing unavailable&quot; because the selected
                model&apos;s standard pricing is not verified. Unverified pricing is
                never treated as zero.
              </p>
            )}

            <div className="mt-6 flex flex-col items-start gap-3">
              <button
                type="button"
                onClick={handleGenerateReport}
                disabled={!state.initialized || !formIsValid || isGeneratingReport || !totals.baseComplete}
                className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isGeneratingReport ? "Generating Report..." : "Generate Report"}
              </button>

              {reportError && (
                <p role="alert" className="text-sm text-red-600 dark:text-red-400">
                  {reportError}
                </p>
              )}
            </div>
          </section>
        </>
      )}
      <section className="mt-10 rounded-xl border border-zinc-200 dark:border-zinc-700 p-6">
        <h2 className="text-lg font-bold mb-2">Stay Updated</h2>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-5">
          Leave your details if you would like to receive updates about this project.
        </p>

        <form onSubmit={handleLeadSubmit} className="max-w-lg space-y-4">
          <div>
            <label htmlFor="lead-name" className="block text-sm font-medium mb-1">
              Name
            </label>
            <input
              id="lead-name"
              type="text"
              value={leadName}
              onChange={(e) => setLeadName(e.target.value)}
              required
              minLength={2}
              maxLength={100}
              autoComplete="name"
              className="w-full rounded-lg border border-zinc-300 dark:border-zinc-600 bg-white dark:bg-zinc-800 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label htmlFor="lead-email" className="block text-sm font-medium mb-1">
              Email
            </label>
            <input
              id="lead-email"
              type="email"
              value={leadEmail}
              onChange={(e) => setLeadEmail(e.target.value)}
              required
              maxLength={254}
              autoComplete="email"
              className="w-full rounded-lg border border-zinc-300 dark:border-zinc-600 bg-white dark:bg-zinc-800 px-3 py-2 text-sm"
            />
          </div>

          <input
            type="text"
            name="website"
            value={leadWebsite}
            onChange={(e) => setLeadWebsite(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
          />

          <label className="flex items-start gap-2 text-sm">
            <input
              type="checkbox"
              checked={leadConsent}
              onChange={(e) => setLeadConsent(e.target.checked)}
              required
              className="mt-1"
            />
            <span>
              I agree to be contacted by email about updates to this project.
            </span>
          </label>

          <button
            type="submit"
            disabled={isSubmittingLead || !leadConsent}
            className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmittingLead ? "Submitting..." : "Submit"}
          </button>

          {leadMessage && (
            <p role="status" className="text-sm text-green-600">{leadMessage}</p>
          )}
          {leadError && (
            <p role="alert" className="text-sm text-red-600">{leadError}</p>
          )}
        </form>
      </section>
    </main>
  );
}
