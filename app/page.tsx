"use client";

import { useState, useEffect, FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const EXAMPLES = ["AAPL", "TSLA", "NVDA", "RELIANCE.NS", "TCS.NS", "MSFT"];

const WHAT_YOU_GET = [
  {
    name: "Growth",
    slug: "growth",
    description: "Total return and CAGR over your chosen period.",
  },
  {
    name: "Risk",
    slug: "risk",
    description: "Volatility, downside volatility, maximum drawdown.",
  },
  {
    name: "Risk-Adjusted",
    slug: "risk-adjusted",
    description: "Sharpe, Sortino, and Calmar ratios.",
  },
  {
    name: "Tail Risk",
    slug: "tail-risk",
    description: "Skewness, kurtosis, VaR and CVaR at 95%.",
  },
  {
    name: "Market Sensitivity",
    slug: "market-sensitivity",
    description: "Beta, alpha, R² vs market benchmark.",
  },
  {
    name: "Stability",
    slug: "stability",
    description: "Max drawdown duration and recovery time.",
  },
  {
    name: "Drawdown Events",
    slug: "drawdown-events",
    description: "Every drawdown episode with peak, trough, recovery dates.",
  },
  {
    name: "Investment Simulation",
    slug: "investment",
    description: "Portfolio value trajectory from your initial capital.",
  },
  {
    name: "AI Verdict",
    slug: "ai-verdict",
    description: "Groq LLM analysis: strengths, weaknesses, and outlook.",
  },
];

export default function Home() {
  const router = useRouter();
  const [ticker, setTicker] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [capital, setCapital] = useState("100000");

  useEffect(() => {
    setEndDate(new Date().toISOString().slice(0, 10));
    setStartDate(
      new Date(Date.now() - 5 * 365.25 * 24 * 3600 * 1000).toISOString().slice(0, 10)
    );
  }, []);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!ticker.trim()) return;
    const params = new URLSearchParams({ start: startDate, end: endDate, capital });
    router.push(`/analyze/${ticker.trim().toUpperCase()}?${params}`);
  }

  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="flex flex-col items-center justify-center px-4 pt-20 pb-16 text-center">
        <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-4 py-1.5 text-xs text-indigo-400 uppercase tracking-widest mb-6">
          Open-source · Free · No login
        </div>

        <h1 className="text-5xl sm:text-6xl font-bold tracking-tight max-w-3xl leading-tight mb-4">
          Institutional-grade quant analysis.{" "}
          <span className="text-indigo-400">For any ticker.</span>
        </h1>

        <p className="text-zinc-400 text-base sm:text-lg max-w-xl mb-10">
          25+ metrics across growth, risk, tail risk, market sensitivity and drawdown — plus an AI
          analyst verdict. Enter any US or Indian market ticker.
        </p>

        {/* Search form */}
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-lg bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-4 text-left"
        >
          <div className="space-y-1">
            <label className="text-xs text-zinc-500 uppercase tracking-widest">Ticker</label>
            <input
              type="text"
              value={ticker}
              onChange={(e) => setTicker(e.target.value)}
              placeholder="e.g. AAPL, TSLA, RELIANCE.NS"
              className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-4 py-3 text-white placeholder:text-zinc-600 focus:outline-none focus:border-indigo-500 transition-colors text-sm"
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
                className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-colors text-sm"
                required
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-zinc-500 uppercase tracking-widest">End Date</label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-colors text-sm"
                required
              />
            </div>
          </div>
          <div className="space-y-1">
            <label className="text-xs text-zinc-500 uppercase tracking-widest">
              Initial Capital (USD)
            </label>
            <input
              type="number"
              value={capital}
              onChange={(e) => setCapital(e.target.value)}
              min={1}
              className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-colors text-sm"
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
        <div className="mt-5 space-y-2">
          <p className="text-xs text-zinc-600 uppercase tracking-widest">Quick examples</p>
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
      </section>

      {/* Feature callouts */}
      <section className="max-w-5xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            {
              title: "25+ Metrics",
              body: "Growth, risk, tail risk, market sensitivity, stability, drawdown events, investment simulation.",
              icon: "📊",
            },
            {
              title: "AI Analyst Verdict",
              body: "Powered by Groq LLM. Instant qualitative analysis of every metric.",
              icon: "🤖",
            },
            {
              title: "Any Global Ticker",
              body: "US stocks, Indian NSE/BSE markets (suffix .NS / .BO). Powered by Yahoo Finance.",
              icon: "🌐",
            },
          ].map((f) => (
            <div
              key={f.title}
              className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-2"
            >
              <span className="text-2xl">{f.icon}</span>
              <p className="font-semibold text-zinc-100">{f.title}</p>
              <p className="text-sm text-zinc-400">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-5xl mx-auto px-4 py-12">
        <h2 className="text-xs text-zinc-500 uppercase tracking-widest mb-6">How it works</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            {
              step: "01",
              title: "Enter your ticker",
              body: "Type any US or Indian stock ticker, pick a date range, and set your initial capital.",
            },
            {
              step: "02",
              title: "We run the analysis",
              body: "We fetch price history and compute 25+ quant metrics across 9 dimensions in seconds.",
            },
            {
              step: "03",
              title: "Read or ask the AI",
              body: "Browse interactive charts and ratio tables — or hit AI Verdict for a plain-English analyst summary.",
            },
          ].map((s) => (
            <div key={s.step} className="flex gap-4">
              <span className="text-3xl font-bold text-indigo-900 font-mono shrink-0">{s.step}</span>
              <div className="space-y-1">
                <p className="font-semibold text-zinc-100">{s.title}</p>
                <p className="text-sm text-zinc-400">{s.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* What you get */}
      <section className="max-w-5xl mx-auto px-4 py-12">
        <h2 className="text-xs text-zinc-500 uppercase tracking-widest mb-6">What you get</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {WHAT_YOU_GET.map((item) => (
            <Link
              key={item.slug}
              href={`/about#${item.slug}`}
              className="bg-zinc-900 border border-zinc-800 hover:border-indigo-500/40 rounded-xl p-4 space-y-1 transition-colors group"
            >
              <p className="font-medium text-zinc-200 group-hover:text-indigo-400 transition-colors text-sm">
                {item.name}
              </p>
              <p className="text-xs text-zinc-500">{item.description}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800 py-8 text-center">
        <p className="text-xs text-zinc-600">
          Quant Event Metrics Framework · Built with Next.js, Recharts, Groq
        </p>
      </footer>
    </main>
  );
}
