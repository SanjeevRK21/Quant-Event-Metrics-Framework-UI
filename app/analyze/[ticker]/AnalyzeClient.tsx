"use client";

import { useEffect, useState, use } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { fetchMetrics, fetchSeries, fetchMarketSeries } from "@/lib/api";
import type { MetricsResponse, SeriesResponse, MarketSeriesResponse } from "@/types";
import GrowthSection from "@/components/sections/GrowthSection";
import RiskSection from "@/components/sections/RiskSection";
import RiskAdjustedSection from "@/components/sections/RiskAdjustedSection";
import TailRiskSection from "@/components/sections/TailRiskSection";
import MarketSection from "@/components/sections/MarketSection";
import StabilitySection from "@/components/sections/StabilitySection";
import DrawdownEventsSection from "@/components/sections/DrawdownEventsSection";
import InvestmentSection from "@/components/sections/InvestmentSection";

const TABS = [
  { id: "growth", label: "Growth" },
  { id: "risk", label: "Risk" },
  { id: "risk_adjusted", label: "Risk-Adjusted" },
  { id: "tail_risk", label: "Tail Risk" },
  { id: "market", label: "Market" },
  { id: "stability", label: "Stability" },
  { id: "drawdown_events", label: "Drawdown Events" },
  { id: "investment", label: "Investment" },
  { id: "ai_verdict", label: "AI Verdict" },
];

export default function AnalyzeClient({ params }: { params: Promise<{ ticker: string }> }) {
  const { ticker } = use(params);
  const searchParams = useSearchParams();
  const router = useRouter();

  const startDate = searchParams.get("start") || "";
  const endDate = searchParams.get("end") || "";
  const capital = Number(searchParams.get("capital") || 100000);

  const [activeTab, setActiveTab] = useState("growth");
  const [metrics, setMetrics] = useState<MetricsResponse | null>(null);
  const [series, setSeries] = useState<SeriesResponse | null>(null);
  const [marketSeries, setMarketSeries] = useState<MarketSeriesResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [verdict, setVerdict] = useState<string | null>(null);
  const [verdictLoading, setVerdictLoading] = useState(false);
  const [verdictError, setVerdictError] = useState<string | null>(null);

  useEffect(() => {
    if (!ticker || !startDate || !endDate) return;
    setLoading(true);
    setError(null);

    Promise.all([
      fetchMetrics(ticker, startDate, endDate, capital),
      fetchSeries(ticker, startDate, endDate, capital),
      fetchMarketSeries(ticker, startDate, endDate),
    ])
      .then(([m, s, ms]) => {
        setMetrics(m);
        setSeries(s);
        setMarketSeries(ms);
      })
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false));
  }, [ticker, startDate, endDate, capital]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <div className="w-10 h-10 rounded-full border-2 border-indigo-500 border-t-transparent animate-spin" />
        <p className="text-zinc-400 text-sm">
          Fetching data for <span className="text-white font-medium">{ticker}</span>…
        </p>
        <p className="text-zinc-600 text-xs">First request may take ~30s (free tier wake-up)</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 px-4">
        <p className="text-red-400 text-sm">{error}</p>
        <button
          onClick={() => router.push("/")}
          className="text-xs text-zinc-500 hover:text-zinc-300 underline"
        >
          ← Go back
        </button>
      </div>
    );
  }

  async function fetchVerdict() {
    if (!metrics) return;
    setVerdictLoading(true);
    setVerdictError(null);
    setVerdict(null);
    try {
      const res = await fetch("/api/verdict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ticker,
          start_date: startDate,
          end_date: endDate,
          metrics: metrics.metrics,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to get verdict");
      setVerdict(data.verdict);
    } catch (e) {
      setVerdictError(e instanceof Error ? e.message : "Unknown error");
    } finally {
      setVerdictLoading(false);
    }
  }

  if (!metrics || !series || !marketSeries) return null;

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-zinc-950/90 backdrop-blur border-b border-zinc-800">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => router.push("/")}
              className="text-zinc-500 hover:text-zinc-300 text-sm transition-colors"
            >
              ←
            </button>
            <div>
              <span className="text-lg font-bold">{ticker}</span>
              <span className="ml-3 text-xs text-zinc-500">
                {startDate} → {endDate}
              </span>
            </div>
          </div>
          <span className="text-xs text-zinc-600 hidden sm:block">
            {metrics.metrics.growth
              ? `Total Return: ${(metrics.metrics.growth.total_return * 100).toFixed(2)}%`
              : ""}
          </span>
        </div>

        {/* Tabs */}
        <div className="max-w-5xl mx-auto px-4 overflow-x-auto">
          <div className="flex gap-1">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`whitespace-nowrap px-4 py-2.5 text-xs font-medium border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? "border-indigo-500 text-indigo-400"
                    : "border-transparent text-zinc-500 hover:text-zinc-300"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-5xl mx-auto px-4 py-8">
        {activeTab === "growth" && <GrowthSection metrics={metrics} series={series} />}
        {activeTab === "risk" && <RiskSection metrics={metrics} series={series} />}
        {activeTab === "risk_adjusted" && <RiskAdjustedSection metrics={metrics} />}
        {activeTab === "tail_risk" && <TailRiskSection metrics={metrics} series={series} />}
        {activeTab === "market" && (
          <MarketSection metrics={metrics} marketSeries={marketSeries} />
        )}
        {activeTab === "stability" && <StabilitySection metrics={metrics} series={series} />}
        {activeTab === "drawdown_events" && <DrawdownEventsSection metrics={metrics} />}
        {activeTab === "investment" && <InvestmentSection metrics={metrics} series={series} />}
        {activeTab === "ai_verdict" && (
          <div className="max-w-2xl mx-auto py-6 flex flex-col gap-6">
            <div>
              <h2 className="text-lg font-semibold mb-1">AI Verdict</h2>
              <p className="text-xs text-zinc-500">
                Groq LLM analysis of all metrics for {ticker} ({startDate} → {endDate})
              </p>
            </div>

            {!verdict && !verdictLoading && (
              <button
                onClick={fetchVerdict}
                className="self-start px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-sm font-medium transition-colors"
              >
                Get AI Verdict
              </button>
            )}

            {verdictLoading && (
              <div className="flex items-center gap-3 text-zinc-400 text-sm">
                <div className="w-5 h-5 rounded-full border-2 border-indigo-500 border-t-transparent animate-spin" />
                Analysing metrics…
              </div>
            )}

            {verdictError && (
              <div className="flex flex-col gap-3">
                <p className="text-red-400 text-sm">{verdictError}</p>
                <button
                  onClick={fetchVerdict}
                  className="self-start px-4 py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-sm transition-colors"
                >
                  Retry
                </button>
              </div>
            )}

            {verdict && (
              <div className="flex flex-col gap-4">
                <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-5 text-sm text-zinc-200 leading-relaxed whitespace-pre-wrap">
                  {verdict}
                </div>
                <button
                  onClick={fetchVerdict}
                  className="self-start px-4 py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs text-zinc-400 transition-colors"
                >
                  Regenerate
                </button>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
