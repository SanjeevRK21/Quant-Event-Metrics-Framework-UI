"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  DEMO_TICKER,
  DEMO_START,
  DEMO_END,
  demoMetrics,
  demoSeries,
  demoMarketSeries,
} from "@/lib/demoData";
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

export default function DemoPage() {
  const [activeTab, setActiveTab] = useState("growth");
  const router = useRouter();

  return (
    <div className="min-h-screen">
      {/* Demo banner */}
      <div className="bg-indigo-900/30 border-b border-indigo-800/40 text-center py-2 px-4">
        <span className="text-xs text-indigo-300">
          Demo — AAPL 2020–2024 (static data) ·{" "}
          <button
            onClick={() => router.push("/")}
            className="underline hover:text-indigo-100 transition-colors"
          >
            Run your own analysis →
          </button>
        </span>
      </div>

      {/* Header */}
      <header className="sticky top-14 z-10 bg-zinc-950/90 backdrop-blur border-b border-zinc-800">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div>
              <span className="text-lg font-bold">{DEMO_TICKER}</span>
              <span className="ml-3 text-xs text-zinc-500">
                {DEMO_START} → {DEMO_END}
              </span>
              <span className="ml-2 text-xs bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 rounded-full px-2 py-0.5">
                Demo
              </span>
            </div>
          </div>
          <span className="text-xs text-zinc-600 hidden sm:block font-mono">
            Total Return: +242.00%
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
        {activeTab === "growth" && (
          <GrowthSection metrics={demoMetrics} series={demoSeries} />
        )}
        {activeTab === "risk" && (
          <RiskSection metrics={demoMetrics} series={demoSeries} />
        )}
        {activeTab === "risk_adjusted" && (
          <RiskAdjustedSection metrics={demoMetrics} />
        )}
        {activeTab === "tail_risk" && (
          <TailRiskSection metrics={demoMetrics} series={demoSeries} />
        )}
        {activeTab === "market" && (
          <MarketSection metrics={demoMetrics} marketSeries={demoMarketSeries} />
        )}
        {activeTab === "stability" && (
          <StabilitySection metrics={demoMetrics} series={demoSeries} />
        )}
        {activeTab === "drawdown_events" && (
          <DrawdownEventsSection metrics={demoMetrics} />
        )}
        {activeTab === "investment" && (
          <InvestmentSection metrics={demoMetrics} series={demoSeries} />
        )}
        {activeTab === "ai_verdict" && (
          <div className="max-w-2xl mx-auto py-6 flex flex-col gap-6">
            <div>
              <h2 className="text-lg font-semibold mb-1">AI Verdict</h2>
              <p className="text-xs text-zinc-500">
                This is a demo — the AI verdict below is a static example of what you&apos;d see
                for a real analysis.
              </p>
            </div>
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-5 text-sm text-zinc-200 leading-relaxed whitespace-pre-wrap">
              {`**Verdict:** AAPL delivered exceptional risk-adjusted returns over 2020–2024, compounding at 27.8% per year with a Sharpe ratio of 1.14 — well above the threshold for justifying its volatility. The stock showed genuine alpha of 11.2% annually over the S&P 500, confirming that its outperformance was not purely a beta story.

**Strengths:**
• Industry-leading Sortino ratio of 1.63 — downside risk was well-compensated by returns
• Recovered from the COVID crash (-32%) in under 150 days, demonstrating strong fundamental support
• Positive annual alpha against ^GSPC across the full period
• Low average drawdown duration relative to magnitude of events

**Weaknesses / Risks:**
• Negative skewness (-0.21) and elevated kurtosis (3.47) indicate fat left tails — extreme down-days occur more often than a normal distribution would predict
• Beta of 1.19 means the stock amplifies broad market drawdowns; in a sustained bear market, losses would exceed the index
• The 2022 drawdown of -27.3% lasted 164 trading days before trough — extended pain for investors who bought the January 2022 high

**Outlook:** The historical metrics paint a picture of a high-quality compounder with above-market growth, genuine alpha generation, and reasonable recovery speed. However, the fat-tail profile warrants position-sizing discipline — this is not a low-volatility defensive holding. Investors already exposed to broad US equity indices should be aware of significant overlap given the 63.1% R² to the S&P 500.`}
            </div>
            <div className="rounded-xl border border-indigo-800/40 bg-indigo-900/20 p-4">
              <p className="text-xs text-indigo-300">
                The real AI Verdict uses Groq LLM to generate a live analysis of your chosen ticker&apos;s actual metrics.{" "}
                <button
                  onClick={() => router.push("/")}
                  className="underline hover:text-indigo-100 transition-colors"
                >
                  Try it with your own stock →
                </button>
              </p>
            </div>
          </div>
        )}
      </main>

      {/* Bottom CTA */}
      <div className="border-t border-zinc-800 max-w-5xl mx-auto px-4 py-12 text-center space-y-4">
        <p className="text-zinc-400 text-sm">
          You just saw AAPL 2020–2024. Now run any ticker you care about.
        </p>
        <button
          onClick={() => router.push("/")}
          className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 active:scale-95 rounded-xl font-semibold transition-all text-sm"
        >
          Run Your Own Analysis →
        </button>
      </div>
    </div>
  );
}
