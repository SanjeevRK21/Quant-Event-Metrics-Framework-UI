"use client";

import MetricCard from "@/components/MetricCard";
import type { MetricsResponse } from "@/types";

interface Props { metrics: MetricsResponse }

function ratingColor(v: number | null): boolean | null {
  if (v === null) return null;
  return v >= 1;
}

export default function RiskAdjustedSection({ metrics }: Props) {
  const ra = metrics.metrics.risk_adjusted;
  if (!ra) return null;

  const fmt = (v: number | null) => v === null ? "N/A" : v.toFixed(2);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-3 gap-4">
        <MetricCard
          label="Sharpe Ratio"
          value={fmt(ra.sharpe_ratio)}
          sub="Reward per unit of total risk (>1 is good)"
          positive={ratingColor(ra.sharpe_ratio)}
        />
        <MetricCard
          label="Sortino Ratio"
          value={fmt(ra.sortino_ratio)}
          sub="Reward per unit of downside risk (>1 is good)"
          positive={ratingColor(ra.sortino_ratio)}
        />
        <MetricCard
          label="Calmar Ratio"
          value={fmt(ra.calmar_ratio)}
          sub="Annual growth vs worst drawdown (>1 is good)"
          positive={ratingColor(ra.calmar_ratio)}
        />
      </div>
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
        <p className="text-sm text-zinc-400 mb-3">How to read these</p>
        <ul className="space-y-2 text-sm text-zinc-500">
          <li><span className="text-zinc-300">Sharpe &gt; 1</span> — returns justify the total volatility taken</li>
          <li><span className="text-zinc-300">Sortino &gt; 1</span> — returns justify the downside risk specifically</li>
          <li><span className="text-zinc-300">Calmar &gt; 1</span> — annual growth exceeded the worst crash experienced</li>
        </ul>
      </div>
    </div>
  );
}
