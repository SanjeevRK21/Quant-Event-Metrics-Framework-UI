"use client";

import MetricCard from "@/components/MetricCard";
import LineChart from "@/components/charts/LineChart";
import type { MetricsResponse, SeriesResponse } from "@/types";

interface Props {
  metrics: MetricsResponse;
  series: SeriesResponse;
}

export default function StabilitySection({ metrics, series }: Props) {
  const s = metrics.metrics.stability;
  if (!s) return null;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <MetricCard
          label="Max Drawdown Duration"
          value={`${s.max_drawdown_duration_days} days`}
          sub="Longest continuous period below previous peak"
          positive={false}
        />
        <MetricCard
          label="Recovery Time"
          value={s.recovery_time_days === -1 ? "Not recovered" : `${s.recovery_time_days} days`}
          sub="Days to recover from deepest drawdown"
          positive={s.recovery_time_days !== -1}
        />
      </div>
      <div>
        <p className="text-xs text-zinc-500 mb-2 uppercase tracking-widest">Rolling 30-Day Sharpe Ratio</p>
        <LineChart
          data={series.series.rolling_sharpe}
          color="#a78bfa"
          valueFormatter={(v) => v.toFixed(2)}
          referenceValue={0}
          height={240}
        />
      </div>
    </div>
  );
}
