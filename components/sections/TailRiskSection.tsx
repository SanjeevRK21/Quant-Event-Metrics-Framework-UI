"use client";

import MetricCard from "@/components/MetricCard";
import ReturnHistogram from "@/components/charts/ReturnHistogram";
import type { MetricsResponse, SeriesResponse } from "@/types";

interface Props {
  metrics: MetricsResponse;
  series: SeriesResponse;
}

export default function TailRiskSection({ metrics, series }: Props) {
  const t = metrics.metrics.tail_risk;
  if (!t) return null;

  const pct = (v: number) => `${(v * 100).toFixed(2)}%`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <MetricCard
          label="Skewness"
          value={t.skewness.toFixed(2)}
          sub={t.skewness < 0 ? "Left-skewed (crash risk)" : "Right-skewed (upside tail)"}
          positive={t.skewness >= 0}
        />
        <MetricCard
          label="Excess Kurtosis"
          value={t.excess_kurtosis.toFixed(2)}
          sub={t.excess_kurtosis > 0 ? "Fat tails — extremes more frequent" : "Thin tails — extremes rare"}
          positive={t.excess_kurtosis <= 0}
        />
        <MetricCard
          label="VaR (95%)"
          value={pct(t.var_95)}
          sub="Loss threshold on 95% of days"
          positive={false}
        />
        <MetricCard
          label="CVaR (95%)"
          value={pct(t.cvar_95)}
          sub="Avg loss on the worst 5% of days"
          positive={false}
        />
      </div>
      <div>
        <p className="text-xs text-zinc-500 mb-2 uppercase tracking-widest">Daily Return Distribution</p>
        <ReturnHistogram
          data={series.series.daily_returns}
          var95={t.var_95}
          cvar95={t.cvar_95}
          height={260}
        />
        <div className="flex gap-6 mt-3 text-xs text-zinc-500">
          <span className="flex items-center gap-1.5"><span className="w-4 h-0.5 border-t-2 border-dashed border-orange-400 inline-block" /> VaR 95%</span>
          <span className="flex items-center gap-1.5"><span className="w-4 h-0.5 border-t-2 border-red-500 inline-block" /> CVaR 95%</span>
        </div>
      </div>
    </div>
  );
}
