"use client";

import { useMemo } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ReferenceLine,
} from "recharts";
import type { SeriesPoint } from "@/types";

interface Props {
  data: SeriesPoint[];
  var95: number;
  cvar95: number;
  height?: number;
}

export default function ReturnHistogram({ data, var95, cvar95, height = 240 }: Props) {
  const bins = useMemo(() => {
    const values = data.map((d) => d.value!).filter((v) => v !== undefined);
    if (!values.length) return [];
    const min = Math.min(...values);
    const max = Math.max(...values);
    const numBins = 40;
    const width = (max - min) / numBins;
    const counts = Array.from({ length: numBins }, (_, i) => ({
      x: min + i * width + width / 2,
      count: 0,
    }));
    values.forEach((v) => {
      const idx = Math.min(Math.floor((v - min) / width), numBins - 1);
      counts[idx].count += 1;
    });
    return counts;
  }, [data]);

  const pct = (v: number) => `${(v * 100).toFixed(2)}%`;

  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={bins} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
        <XAxis
          dataKey="x"
          tick={{ fill: "#71717a", fontSize: 10 }}
          tickFormatter={pct}
          interval={7}
        />
        <YAxis tick={{ fill: "#71717a", fontSize: 11 }} width={36} />
        <Tooltip
          contentStyle={{ background: "#18181b", border: "1px solid #3f3f46", borderRadius: 8 }}
          formatter={(v: unknown) => [v as number, "Days"]}
          labelFormatter={(v: unknown) => pct(v as number)}
        />
        <ReferenceLine x={var95} stroke="#f97316" strokeWidth={2} strokeDasharray="4 4"
          label={{ value: "VaR 95%", fill: "#f97316", fontSize: 10, position: "top" }} />
        <ReferenceLine x={cvar95} stroke="#ef4444" strokeWidth={2}
          label={{ value: "CVaR 95%", fill: "#ef4444", fontSize: 10, position: "top" }} />
        <Bar dataKey="count" fill="#6366f1" fillOpacity={0.8} radius={[2, 2, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
