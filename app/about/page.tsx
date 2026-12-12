import Link from "next/link";

const METRIC_SECTIONS = [
  {
    id: "growth",
    title: "Growth",
    what: "Measures how much the investment has grown in absolute and annualised terms over the selected period.",
    metrics: [
      { name: "Total Return", desc: "Percentage gain (or loss) from start price to end price." },
      { name: "CAGR", desc: "Compound Annual Growth Rate — the smoothed annual growth if returns were constant." },
    ],
    why: "CAGR normalises returns across different holding periods, making two stocks comparable regardless of when you measured them. A high total return over a short window may look impressive but collapse when annualised.",
  },
  {
    id: "risk",
    title: "Risk",
    what: "Quantifies how much the price fluctuates and the worst sustained loss experienced.",
    metrics: [
      { name: "Annualised Volatility", desc: "Standard deviation of daily returns, scaled to a year." },
      { name: "Downside Volatility", desc: "Volatility calculated only on negative-return days." },
      { name: "Max Drawdown", desc: "Largest peak-to-trough decline over the period." },
    ],
    why: "Downside volatility is more actionable than total volatility — a stock that gaps up frequently but rarely gaps down is very different from one with symmetric swings. Max drawdown anchors the worst-case lived experience for a buy-and-hold investor.",
  },
  {
    id: "risk-adjusted",
    title: "Risk-Adjusted Returns",
    what: "Weighs returns against the risk taken to achieve them, telling you whether the gains justified the volatility.",
    metrics: [
      { name: "Sharpe Ratio", desc: "Excess return over risk-free rate divided by total volatility. >1 is good." },
      { name: "Sortino Ratio", desc: "Same as Sharpe but divides only by downside volatility. >1 is good." },
      { name: "Calmar Ratio", desc: "Annual CAGR divided by absolute max drawdown. >1 means growth exceeded the worst crash." },
    ],
    why: "Two stocks with identical returns but different volatility profiles are not equivalent investments. Sharpe below 1 means you would have been better compensated per unit of risk in a diversified index. Calmar rewards smooth compounders over lottery-ticket profiles.",
  },
  {
    id: "tail-risk",
    title: "Tail Risk",
    what: "Analyses the shape of the return distribution to surface crash probability and extreme-loss magnitude.",
    metrics: [
      { name: "Skewness", desc: "Negative skew means more extreme losses than gains; positive means the reverse." },
      { name: "Excess Kurtosis", desc: "Fat tails (>0) indicate extreme days are more frequent than a normal distribution predicts." },
      { name: "VaR (95%)", desc: "Value at Risk — on 95% of trading days, daily loss should not exceed this threshold." },
      { name: "CVaR (95%)", desc: "Conditional VaR — the average loss on the worst 5% of days." },
    ],
    why: "Mean-variance analysis ignores the shape of the distribution. A stock with negative skew and fat tails can look attractive on Sharpe but devastate a portfolio during a stress event. CVaR is the metric regulators use for portfolio risk limits precisely because it captures expected severity, not just threshold.",
  },
  {
    id: "market-sensitivity",
    title: "Market Sensitivity",
    what: "Measures how the stock moves relative to its market index, isolating systematic vs idiosyncratic return.",
    metrics: [
      { name: "Beta", desc: "How much the stock moves for every 1% move in the benchmark. >1 means more volatile than market." },
      { name: "Alpha (annual)", desc: "Excess return above what Beta alone would predict. Positive alpha signals genuine stock-picking value." },
      { name: "R²", desc: "What fraction of the stock's daily variance is explained by the benchmark's movement." },
    ],
    why: "A high-beta stock in a bull market looks like a genius pick; strip the market return and check alpha to see the true skill signal. R² tells you how much of your diversification benefit disappears if you already hold the index.",
  },
  {
    id: "stability",
    title: "Stability",
    what: "Focuses on the duration of distress periods — how long the stock stays underwater and how quickly it heals.",
    metrics: [
      { name: "Max Drawdown Duration", desc: "Number of consecutive calendar days the price stayed below its previous all-time high." },
      { name: "Recovery Time", desc: "Days from trough to full recovery of the deepest drawdown. -1 if not yet recovered." },
    ],
    why: "An investor who bought at a local peak needs to know not just how far the price fell, but how long they sat at a loss before getting even. A 30% drawdown that recovers in 60 days is very different from one that takes 3 years.",
  },
  {
    id: "drawdown-events",
    title: "Drawdown Events",
    what: "Enumerates every distinct drawdown episode — defined as any contiguous period below the rolling peak — sorted by severity.",
    metrics: [
      { name: "Peak Date", desc: "Date the price set the local high before the decline." },
      { name: "Trough Date", desc: "Date of the lowest point during the episode." },
      { name: "Recovery Date", desc: "Date the price reclaimed the prior peak. Null if ongoing." },
      { name: "Drawdown %", desc: "Percentage decline from peak to trough." },
      { name: "Duration / Recovery days", desc: "How long each phase lasted." },
    ],
    why: "Aggregate max drawdown hides the frequency and clustering of losses. A stock with 12 drawdown events under 10% each has a completely different risk profile from one with two catastrophic drops, even if the stated max drawdown is identical.",
  },
  {
    id: "investment",
    title: "Investment Simulation",
    what: "Tracks a hypothetical lump-sum investment of your chosen initial capital through the full period.",
    metrics: [
      { name: "Final Value", desc: "What the initial capital grew to by end date." },
      { name: "Peak / Lowest Value", desc: "Best and worst closing portfolio values, with dates." },
      { name: "Largest Daily Gain / Loss", desc: "Biggest single-day dollar swing in both directions." },
    ],
    why: "Dollar amounts are psychologically concrete where percentages are abstract. Knowing your $100k would have dropped to $67k in March 2020 before eventually reaching $342k tests your conviction in a way that '-33%' never quite does.",
  },
  {
    id: "ai-verdict",
    title: "AI Verdict",
    what: "A Groq-powered LLM receives all 25+ computed metrics and returns a structured analyst-style commentary.",
    metrics: [
      { name: "Historical quality verdict", desc: "2–3 sentence summary of the stock's overall performance profile." },
      { name: "Key strengths", desc: "Bullet points on what the data shows working well." },
      { name: "Key weaknesses / risks", desc: "Bullet points on red flags surfaced by the metrics." },
      { name: "Future potential outlook", desc: "Measured, data-grounded view on what the history implies about future prospects." },
    ],
    why: "Metrics in isolation require domain knowledge to interpret. The LLM synthesises the full picture — identifying when a high Sharpe is undermined by negative skew, or when strong CAGR comes with unsustainable drawdown depth — in plain English, in seconds.",
  },
];

export default function AboutPage() {
  return (
    <main className="max-w-3xl mx-auto px-4 py-16 space-y-16">
      {/* Header */}
      <section className="space-y-4">
        <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-4 py-1.5 text-xs text-indigo-400 uppercase tracking-widest">
          Methodology
        </div>
        <h1 className="text-4xl font-bold tracking-tight">Methodology &amp; Metrics</h1>
        <p className="text-zinc-400 text-base leading-relaxed">
          What the Quant Event Metrics Framework measures, and why each metric matters to a
          practitioner. Every number shown in the analysis dashboard is defined here.
        </p>
      </section>

      {/* Metric sections */}
      <section className="space-y-6">
        {METRIC_SECTIONS.map((s) => (
          <div
            key={s.id}
            id={s.id}
            className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-4 scroll-mt-20"
          >
            <h2 className="text-lg font-semibold text-zinc-100">{s.title}</h2>

            <div>
              <p className="text-xs text-zinc-500 uppercase tracking-widest mb-1">What it measures</p>
              <p className="text-sm text-zinc-300 leading-relaxed">{s.what}</p>
            </div>

            <div>
              <p className="text-xs text-zinc-500 uppercase tracking-widest mb-2">Key metrics</p>
              <ul className="space-y-1.5">
                {s.metrics.map((m) => (
                  <li key={m.name} className="flex gap-2 text-sm">
                    <span className="text-zinc-200 font-medium shrink-0">{m.name}</span>
                    <span className="text-zinc-500">— {m.desc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-xs text-zinc-500 uppercase tracking-widest mb-1">Why a quant cares</p>
              <p className="text-sm text-zinc-400 leading-relaxed">{s.why}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Data & Limitations */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-zinc-100">Data &amp; Limitations</h2>
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
          <ul className="space-y-3 text-sm text-zinc-400">
            <li className="flex gap-2">
              <span className="text-zinc-500 shrink-0">▸</span>
              <span>
                <span className="text-zinc-200">Data source:</span> Yahoo Finance via the{" "}
                <code className="font-mono text-xs bg-zinc-800 px-1 py-0.5 rounded">yfinance</code>{" "}
                Python library on the backend API.
              </span>
            </li>
            <li className="flex gap-2">
              <span className="text-zinc-500 shrink-0">▸</span>
              <span>
                <span className="text-zinc-200">Cache:</span> Metric and series responses are cached
                for 5 minutes server-side (Next.js{" "}
                <code className="font-mono text-xs bg-zinc-800 px-1 py-0.5 rounded">
                  revalidate: 300
                </code>
                ). Repeated requests within that window are instant.
              </span>
            </li>
            <li className="flex gap-2">
              <span className="text-zinc-500 shrink-0">▸</span>
              <span>
                <span className="text-zinc-200">No real-time data.</span> Prices are end-of-day
                adjusted closes. Intraday analysis is not supported.
              </span>
            </li>
            <li className="flex gap-2">
              <span className="text-zinc-500 shrink-0">▸</span>
              <span>
                <span className="text-zinc-200">Cold-start latency:</span> The backend is hosted on
                Render's free tier. The first request after a period of inactivity may take up to
                ~30 seconds to wake the server.
              </span>
            </li>
            <li className="flex gap-2">
              <span className="text-zinc-500 shrink-0">▸</span>
              <span>
                <span className="text-zinc-200">Market hours:</span> Analysis runs any time, but
                the most recent price only updates after market close for that exchange.
              </span>
            </li>
            <li className="flex gap-2">
              <span className="text-zinc-500 shrink-0">▸</span>
              <span>
                <span className="text-zinc-200">Not investment advice.</span> All metrics are
                descriptive of historical behaviour. Past performance does not predict future
                results.
              </span>
            </li>
          </ul>
        </div>
      </section>

      {/* Architecture */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-zinc-100">Architecture</h2>
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
          <pre className="text-xs text-zinc-400 font-mono leading-relaxed overflow-x-auto whitespace-pre">{`Browser (Next.js UI)
       │
       ├─ POST /api/verdict ──► Groq LLM API
       │                            (llama-3.3-70b-versatile)
       │
       └─ lib/api.ts ──────────► Quant Metrics API  (FastAPI · Render)
                                       │
                                       └─► Yahoo Finance  (yfinance)`}</pre>
        </div>
      </section>

      {/* CTA */}
      <section className="text-center space-y-4 pb-8">
        <p className="text-zinc-400 text-sm">Ready to see it in action?</p>
        <div className="flex justify-center gap-3">
          <Link
            href="/demo"
            className="px-5 py-2.5 bg-zinc-800 hover:bg-zinc-700 rounded-xl text-sm font-medium transition-colors"
          >
            View Demo
          </Link>
          <Link
            href="/"
            className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-sm font-medium transition-colors"
          >
            Analyze a Ticker →
          </Link>
        </div>
      </section>
    </main>
  );
}
