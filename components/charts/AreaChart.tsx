"use client";

import {
  ResponsiveContainer,
  AreaChart as ReAreaChart,
  Area,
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
  height?: number;
}

export default function AreaChart({
  data,
  color = "#ef4444",
  valueFormatter = (v) => `${(v * 100).toFixed(2)}%`,
  height = 220,
}: Props) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <ReAreaChart data={data} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={color} stopOpacity={0.3} />
            <stop offset="95%" stopColor={color} stopOpacity={0.0} />
          </linearGradient>
        </defs>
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
        <ReferenceLine y={0} stroke="#52525b" />
        <Area
          type="monotone"
          dataKey="value"
          stroke={color}
          fill="url(#areaGrad)"
          dot={false}
          strokeWidth={2}
        />
      </ReAreaChart>
    </ResponsiveContainer>
  );
}
