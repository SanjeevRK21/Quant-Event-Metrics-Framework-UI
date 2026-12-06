"use client";

import {
  ResponsiveContainer,
  LineChart as ReLineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ReferenceLine,
} from "recharts";

interface Props {
  data: { date: string; value: number }[];
  color?: string;
  valueFormatter?: (v: number) => string;
  referenceValue?: number;
  height?: number;
}

export default function LineChart({
  data,
  color = "#6366f1",
  valueFormatter = (v) => v.toFixed(2),
  referenceValue,
  height = 220,
}: Props) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <ReLineChart data={data} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
        <XAxis
          dataKey="date"
          tick={{ fill: "#71717a", fontSize: 11 }}
          tickFormatter={(d) => d.slice(0, 7)}
          interval="preserveStartEnd"
        />
        <YAxis
          tick={{ fill: "#71717a", fontSize: 11 }}
          tickFormatter={valueFormatter}
          width={60}
        />
        <Tooltip
          contentStyle={{ background: "#18181b", border: "1px solid #3f3f46", borderRadius: 8 }}
          labelStyle={{ color: "#a1a1aa" }}
          formatter={(v: unknown) => [valueFormatter(v as number), ""]}
        />
        {referenceValue !== undefined && (
          <ReferenceLine y={referenceValue} stroke="#52525b" strokeDasharray="4 4" />
        )}
        <Line
          type="monotone"
          dataKey="value"
          stroke={color}
          dot={false}
          strokeWidth={2}
        />
      </ReLineChart>
    </ResponsiveContainer>
  );
}
