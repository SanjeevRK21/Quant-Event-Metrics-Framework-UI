"use client";

interface Props {
  label: string;
  value: string;
  sub?: string;
  positive?: boolean | null;
}

export default function MetricCard({ label, value, sub, positive }: Props) {
  const color =
    positive === true
      ? "text-emerald-400"
      : positive === false
      ? "text-red-400"
      : "text-white";

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 flex flex-col gap-1">
      <span className="text-xs text-zinc-400 uppercase tracking-widest">{label}</span>
      <span className={`text-2xl font-semibold ${color}`}>{value}</span>
      {sub && <span className="text-xs text-zinc-500">{sub}</span>}
    </div>
  );
}
