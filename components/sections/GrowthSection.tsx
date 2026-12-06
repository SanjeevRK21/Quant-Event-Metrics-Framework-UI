"use client";

import MetricCard from "@/components/MetricCard";
import LineChart from "@/components/charts/LineChart";
import type { MetricsResponse, SeriesResponse } from "@/types";

interface Props {
  metrics: MetricsResponse;
  series: SeriesResponse;
}

export default function GrowthSection({ metrics, series }: Props) {
  const g = metrics.metrics.growth;
  if (!g) return null;

  const pct = (v: number) => `${(v * 100).toFixed(2)}%`;
  const priceData = series.series.prices.map((p) => ({ date: p.date, value: p.price }));

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <MetricCard
          label="Total Return"
          value={pct(g.total_return)}
          sub="Start → End of period"
          positive={g.total_return >= 0}
        />
        <MetricCard
          label="CAGR"
          value={pct(g.cagr)}
          sub="Compounded Annual Growth Rate"
          positive={g.cagr >= 0}
        />
      </div>
      <div>
        <p className="text-xs text-zinc-500 mb-2 uppercase tracking-widest">Price History</p>
        <LineChart
          data={priceData}
          color="#6366f1"
          valueFormatter={(v) => `$${v.toFixed(2)}`}
          height={240}
        />
      </div>
      <div>
        <p className="text-xs text-zinc-500 mb-2 uppercase tracking-widest">Cumulative Return</p>
        <LineChart
          data={series.series.cumulative_returns}
          color={g.total_return >= 0 ? "#10b981" : "#ef4444"}
          valueFormatter={pct}
          referenceValue={0}
          height={200}
        />
      </div>
    </div>
  );
}
