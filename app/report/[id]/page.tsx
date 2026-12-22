import { notFound } from "next/navigation";
import { getReportById } from "../../lib/db";
import { Suspense } from "react";
import { connection } from "next/server";

type ReportPageProps = {
  params: Promise<{ id: string }>;
};

type CostResult = {
  status: "available" | "unavailable" | "invalid";
  monthlyCost: number | null;
  annualCost: number | null;
  reason?: string;
};

type ScenarioResult = {
  status: "available" | "unavailable" | "invalid";
  monthlySavings: number | null;
  annualSavings: number | null;
  reason?: string;
};

type WorkloadResult = {
  provider: string;
  model: string;
  monthlyRequests: number;
  avgInputTokens: number;
  avgOutputTokens: number;
  repeatedPrefixShare: number;
  batchEligible: number;
  taskType: string;
  qualityRequirement: string;
  cacheReadTokensPerRequest?: number;
  cacheWriteTokensPerRequest?: number;
  retentionWindow?: string;
  pricingPeriod?: "peak" | "off-peak";
  base: CostResult;
  batch: ScenarioResult | null;
  cache: ScenarioResult | null;
};

type ReportSnapshot = {
  generatedAt: string;
  aggregates: {
    totalMonthlyBase: number;
    totalAnnualBase: number;
    totalBatchMonthlySavings: number;
    totalBatchAnnualSavings: number;
    totalCacheMonthlySavings: number;
    totalCacheAnnualSavings: number;
  };
  workloads: WorkloadResult[];
};

async function ReportContent({ params }: ReportPageProps) {
  await connection();

  const { id } = await params;

  const report = await getReportById(id);

  if (!report) {
    notFound();
  }

  let snapshot: ReportSnapshot;
  try {
    snapshot = JSON.parse(report.snapshot);
  } catch {
    notFound();
  }

  const formatCurrency = (value: number | null): string =>
    value !== null ? `$${value.toFixed(2)}` : "—";

  return (
    <main className="container mx-auto p-6 max-w-6xl bg-zinc-50 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-2">Cost Optimization Report</h1>
      <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-6">
        Generated: {new Date(snapshot.generatedAt).toLocaleString()}
      </p>

      <section className="mb-8 p-4 bg-white dark:bg-zinc-800 rounded-lg border border-zinc-300 dark:border-zinc-300 shadow-sm">
        <h2 className="text-lg font-bold mb-4">Aggregate Totals</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-3 bg-zinc-100 dark:bg-zinc-700 rounded-lg">
            <p className="text-xs text-zinc-500 dark:text-zinc-400">Total Monthly Base Cost</p>
            <p className="text-lg font-mono font-bold">{formatCurrency(
              snapshot.aggregates.totalMonthlyBase
            )}</p>
          </div>
          <div className="p-3 bg-zinc-100 dark:bg-zinc-700 rounded-lg">
            <p className="text-xs text-zinc-500 dark:text-zinc-400">Total Annual Base Cost</p>
            <p className="text-lg font-mono font-bold">{formatCurrency(
              snapshot.aggregates.totalAnnualBase
            )}</p>
          </div>
          <div className="p-3 bg-zinc-100 dark:bg-zinc-700 rounded-lg">
            <p className="text-xs text-zinc-500 dark:text-zinc-400">Total Monthly Batch Savings</p>
            <p className="text-lg font-mono font-bold text-green-600 dark:text-green-400">
              {formatCurrency(snapshot.aggregates.totalBatchMonthlySavings)}
            </p>
          </div>
          <div className="p-3 bg-zinc-100 dark:bg-zinc-700 rounded-lg">
            <p className="text-xs text-zinc-500 dark:text-zinc-400">Total Monthly Cache Savings</p>
            <p className="text-lg font-mono font-bold text-green-600 dark:text-green-400">
              {formatCurrency(snapshot.aggregates.totalCacheMonthlySavings)}
            </p>
          </div>
        </div>
      </section>

      <h2 className="text-xl font-bold mb-4">Workloads</h2>
      {snapshot.workloads.map((w, idx) => (
        <section key={w.model} className="mb-6">
          <h3 className="text-md font-semibold mb-2">
            {idx + 1}. {w.provider} / {w.model}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 p-3 bg-zinc-100 dark:bg-zinc-800 rounded-lg border border-zinc-300 dark:border-zinc-600">
            <div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">Task Type</p>
              <p className="font-medium">{w.taskType}</p>
            </div>
            <div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">Quality Requirement</p>
              <p className="font-medium">{w.qualityRequirement}</p>
            </div>
            <div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">Monthly Requests</p>
              <p className="font-medium">{w.monthlyRequests.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">Avg Input Tokens</p>
              <p className="font-medium">{w.avgInputTokens.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">Avg Output Tokens</p>
              <p className="font-medium">{w.avgOutputTokens.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">Batch Eligible</p>
              <p className="font-medium">{w.batchEligible}%</p>
            </div>
            <div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">Repeated Prefix</p>
              <p className="font-medium">{w.repeatedPrefixShare}%</p>
            </div>
          {w.pricingPeriod && (
            <div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">Pricing Period</p>
              <p className="font-medium">{w.pricingPeriod}</p>
            </div>
          )}
          </div>

          <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="p-3 bg-zinc-50 dark:bg-zinc-900 rounded border border-zinc-200 dark:border-zinc-700">
              <p className="text-xs text-zinc-600 dark:text-zinc-400">Base Cost</p>
              <p className="font-mono">
                {w.base.status === "available"
                  ? `${formatCurrency(w.base.monthlyCost)} / ${formatCurrency(w.base.annualCost)}/yr`
                  : <span className="text-amber-600">{w.base.reason || "Unavailable"}</span>}
              </p>
            </div>
            {w.batchEligible > 0 && (
              <div className="p-3 bg-zinc-50 dark:bg-zinc-900 rounded border border-zinc-200 dark:border-zinc-700">
                <p className="text-xs text-zinc-600 dark:text-zinc-400">Batch Savings</p>
                <p className="font-mono">
                  {w.batch?.status === "available"
                    ? `${formatCurrency(w.batch.monthlySavings)} / ${formatCurrency(w.batch.annualSavings)}/yr`
                    : <span className={w.batch?.status === "unavailable" ? "text-amber-600" : "text-red-600"}>
                        {w.batch?.reason || "N/A"}
                      </span>}
                </p>
              </div>
            )}
            {w.repeatedPrefixShare > 0 && (
              <div className="p-3 bg-zinc-50 dark:bg-zinc-900 rounded border border-zinc-200 dark:border-zinc-700">
                <p className="text-xs text-zinc-600 dark:text-zinc-400">Cache Savings</p>
                <p className="font-mono">
                  {w.cache?.status === "available"
                    ? `${formatCurrency(w.cache.monthlySavings)} / ${formatCurrency(w.cache.annualSavings)}/yr`
                    : <span className={w.cache?.status === "unavailable" ? "text-amber-600" : "text-red-600"}>
                        {w.cache?.reason || "N/A"}
                      </span>}
                </p>
              </div>
            )}
          </div>

        </section>
      ))}
    </main>
  );
}

export default function ReportPage({ params }: ReportPageProps) {
  return (
    <Suspense fallback={<main className="container mx-auto p-6">Loading report...</main>}>
      <ReportContent params={params} />
    </Suspense>
  );
}