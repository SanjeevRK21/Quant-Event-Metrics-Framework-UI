"use client";

import MetricCard from "@/components/MetricCard";
import LineChart from "@/components/charts/LineChart";
import AreaChart from "@/components/charts/AreaChart";
import type { MetricsResponse, SeriesResponse } from "@/types";

interface Props {
  metrics: MetricsResponse;
  series: SeriesResponse;
}

export default function RiskSection({ metrics, series }: Props) {
  const r = metrics.metrics.risk;
  if (!r) return null;

  const pct = (v: number) => `${(v * 100).toFixed(2)}%`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-3 gap-4">
        <MetricCard
          label="Annualized Volatility"
          value={pct(r.annualized_volatility)}
          sub="Overall price fluctuation"
          positive={false}
        />
        <MetricCard
          label="Downside Volatility"
          value={pct(r.downside_volatility)}
          sub="Negative-only fluctuation"
          positive={false}
        />
        <MetricCard
          label="Max Drawdown"
          value={pct(r.max_drawdown)}
          sub="Worst peak-to-trough loss"
          positive={false}
        />
      </div>
      <div>
        <p className="text-xs text-zinc-500 mb-2 uppercase tracking-widest">Rolling 30-Day Volatility (Annualized)</p>
        <LineChart
          data={series.series.rolling_volatility}
          color="#f97316"
          valueFormatter={pct}
          height={220}
        />
      </div>
      <div>
        <p className="text-xs text-zinc-500 mb-2 uppercase tracking-widest">Drawdown Over Time</p>
        <AreaChart
          data={series.series.drawdown}
          color="#ef4444"
          valueFormatter={pct}
          height={220}
        />
      </div>
    </div>
  );
}
