"use client";

import MetricCard from "@/components/MetricCard";
import ScatterPlot from "@/components/charts/ScatterPlot";
import type { MetricsResponse, MarketSeriesResponse } from "@/types";

interface Props {
  metrics: MetricsResponse;
  marketSeries: MarketSeriesResponse;
}

export default function MarketSection({ metrics, marketSeries }: Props) {
  const m = metrics.metrics.market_sensitivity;
  if (!m) return null;

  const pct = (v: number) => `${(v * 100).toFixed(2)}%`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-3 gap-4">
        <MetricCard
          label="Beta"
          value={m.beta.toFixed(2)}
          sub={m.beta > 1 ? "More volatile than market" : "Less volatile than market"}
          positive={null}
        />
        <MetricCard
          label="Alpha (Annual)"
          value={pct(m.alpha_annual)}
          sub="Excess return vs benchmark"
          positive={m.alpha_annual >= 0}
        />
        <MetricCard
          label="R²"
          value={m.r_squared.toFixed(2)}
          sub={`${(m.r_squared * 100).toFixed(0)}% of movement explained by ${m.market_benchmark}`}
          positive={null}
        />
      </div>
      <div>
        <p className="text-xs text-zinc-500 mb-2 uppercase tracking-widest">
          Daily Returns: {metrics.ticker} vs {m.market_benchmark}
        </p>
        <ScatterPlot
          data={marketSeries.scatter}
          stockTicker={metrics.ticker}
          marketBenchmark={m.market_benchmark}
          height={280}
        />
      </div>
    </div>
  );
}
