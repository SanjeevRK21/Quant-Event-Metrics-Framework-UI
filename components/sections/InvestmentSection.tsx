"use client";

import MetricCard from "@/components/MetricCard";
import LineChart from "@/components/charts/LineChart";
import type { MetricsResponse, SeriesResponse } from "@/types";

interface Props {
  metrics: MetricsResponse;
  series: SeriesResponse;
}

export default function InvestmentSection({ metrics, series }: Props) {
  const inv = metrics.metrics.investment;
  if (!inv) return null;

  const money = (v: number) =>
    new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(v);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <MetricCard
          label="Initial Capital"
          value={money(inv.initial_capital)}
          sub="Starting investment"
          positive={null}
        />
        <MetricCard
          label="Final Value"
          value={money(inv.final_value)}
          sub={`As of ${metrics.end_date}`}
          positive={inv.final_value >= inv.initial_capital}
        />
        <MetricCard
          label="Peak Value"
          value={money(inv.max_value)}
          sub={inv.max_value_date}
          positive={true}
        />
        <MetricCard
          label="Lowest Value"
          value={money(inv.min_value)}
          sub={inv.min_value_date}
          positive={false}
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <MetricCard
          label="Largest Daily Gain"
          value={money(inv.max_daily_gain)}
          sub={inv.max_daily_gain_date}
          positive={true}
        />
        <MetricCard
          label="Largest Daily Loss"
          value={money(inv.max_daily_loss)}
          sub={inv.max_daily_loss_date}
          positive={false}
        />
      </div>
      <div>
        <p className="text-xs text-zinc-500 mb-2 uppercase tracking-widest">Portfolio Value Over Time</p>
        <LineChart
          data={series.series.portfolio_value}
          color="#10b981"
          valueFormatter={money}
          height={260}
        />
      </div>
    </div>
  );
}
