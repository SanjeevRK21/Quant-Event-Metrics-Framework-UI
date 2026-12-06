"use client";

import type { MetricsResponse } from "@/types";

interface Props { metrics: MetricsResponse }

export default function DrawdownEventsSection({ metrics }: Props) {
  const de = metrics.metrics.drawdown_events;
  if (!de) return null;

  const sorted = [...de.events].sort((a, b) => a.drawdown_pct - b.drawdown_pct);

  return (
    <div className="space-y-4">
      <p className="text-sm text-zinc-400">{de.total_events} drawdown episodes detected</p>
      <div className="overflow-x-auto rounded-xl border border-zinc-800">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-zinc-800 text-zinc-500 text-xs uppercase tracking-widest">
              <th className="text-left px-4 py-3">Peak</th>
              <th className="text-left px-4 py-3">Trough</th>
              <th className="text-left px-4 py-3">Recovery</th>
              <th className="text-right px-4 py-3">Drawdown %</th>
              <th className="text-right px-4 py-3">Duration (d)</th>
              <th className="text-right px-4 py-3">Recovery (d)</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((e, i) => (
              <tr
                key={i}
                className="border-b border-zinc-800/50 hover:bg-zinc-900/60 transition-colors"
              >
                <td className="px-4 py-2.5 text-zinc-300">{e.peak_date}</td>
                <td className="px-4 py-2.5 text-zinc-300">{e.trough_date}</td>
                <td className="px-4 py-2.5 text-zinc-400">{e.recovery_date ?? "Ongoing"}</td>
                <td className="px-4 py-2.5 text-right text-red-400 font-medium">
                  {e.drawdown_pct.toFixed(2)}%
                </td>
                <td className="px-4 py-2.5 text-right text-zinc-300">{e.drawdown_duration_days}</td>
                <td className="px-4 py-2.5 text-right text-zinc-400">
                  {e.recovery_time_days ?? "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
