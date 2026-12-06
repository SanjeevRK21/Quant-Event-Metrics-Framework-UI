"use client";

import { useState, useEffect, FormEvent } from "react";
import { useRouter } from "next/navigation";

const EXAMPLES = ["AAPL", "TSLA", "NVDA", "RELIANCE.NS", "TCS.NS", "MSFT"];

export default function Home() {
  const router = useRouter();

  const [ticker, setTicker] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  useEffect(() => {
    setEndDate(new Date().toISOString().slice(0, 10));
    setStartDate(new Date(Date.now() - 5 * 365.25 * 24 * 3600 * 1000).toISOString().slice(0, 10));
  }, []);
  const [capital, setCapital] = useState("100000");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!ticker.trim()) return;
    const params = new URLSearchParams({ start: startDate, end: endDate, capital });
    router.push(`/analyze/${ticker.trim().toUpperCase()}?${params}`);
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 py-16">
      <div className="w-full max-w-lg space-y-10">
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-4 py-1.5 text-xs text-indigo-400 uppercase tracking-widest">
            Quant Metrics
          </div>
          <h1 className="text-4xl font-bold tracking-tight">
            Stock Analysis
          </h1>
          <p className="text-zinc-400 text-sm">
            Growth · Risk · Tail Risk · Market Sensitivity · Drawdown Events · Investment Simulation
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs text-zinc-500 uppercase tracking-widest">Ticker</label>
            <input
              type="text"
              value={ticker}
              onChange={(e) => setTicker(e.target.value)}
              placeholder="e.g. AAPL, TSLA, RELIANCE.NS"
              className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-white placeholder:text-zinc-600 focus:outline-none focus:border-indigo-500 transition-colors text-sm"
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs text-zinc-500 uppercase tracking-widest">Start Date</label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-colors text-sm"
                required
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-zinc-500 uppercase tracking-widest">End Date</label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-colors text-sm"
                required
              />
            </div>
          </div>
          <div className="space-y-1">
            <label className="text-xs text-zinc-500 uppercase tracking-widest">Initial Capital (USD)</label>
            <input
              type="number"
              value={capital}
              onChange={(e) => setCapital(e.target.value)}
              min={1}
              className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-colors text-sm"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-500 active:scale-[0.98] transition-all rounded-xl py-3 text-sm font-semibold"
          >
            Analyze →
          </button>
        </form>

        {/* Quick examples */}
        <div className="space-y-2">
          <p className="text-xs text-zinc-600 text-center uppercase tracking-widest">Quick examples</p>
          <div className="flex flex-wrap justify-center gap-2">
            {EXAMPLES.map((ex) => (
              <button
                key={ex}
                onClick={() => setTicker(ex)}
                className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-lg px-3 py-1.5 text-xs text-zinc-400 hover:text-zinc-200 transition-colors"
              >
                {ex}
              </button>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
