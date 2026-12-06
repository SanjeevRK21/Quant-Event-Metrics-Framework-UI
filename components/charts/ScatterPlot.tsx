"use client";

import {
  ResponsiveContainer,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ReferenceLine,
} from "recharts";
import type { ScatterPoint } from "@/types";

interface Props {
  data: ScatterPoint[];
  stockTicker: string;
  marketBenchmark: string;
  height?: number;
}

export default function ScatterPlot({ data, stockTicker, marketBenchmark, height = 260 }: Props) {
  const pct = (v: number) => `${(v * 100).toFixed(2)}%`;
  return (
    <ResponsiveContainer width="100%" height={height}>
      <ScatterChart margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
        <XAxis
          dataKey="market_return"
          name={marketBenchmark}
          type="number"
          tick={{ fill: "#71717a", fontSize: 11 }}
          tickFormatter={pct}
          label={{ value: marketBenchmark, position: "insideBottom", offset: -2, fill: "#71717a", fontSize: 11 }}
        />
        <YAxis
          dataKey="stock_return"
          name={stockTicker}
          type="number"
          tick={{ fill: "#71717a", fontSize: 11 }}
          tickFormatter={pct}
          width={60}
        />
        <Tooltip
          contentStyle={{ background: "#18181b", border: "1px solid #3f3f46", borderRadius: 8 }}
          formatter={(v: unknown, name: unknown) => [pct(v as number), name as string]}
        />
        <ReferenceLine y={0} stroke="#52525b" strokeDasharray="4 4" />
        <ReferenceLine x={0} stroke="#52525b" strokeDasharray="4 4" />
        <Scatter data={data} fill="#6366f1" fillOpacity={0.6} />
      </ScatterChart>
    </ResponsiveContainer>
  );
}
