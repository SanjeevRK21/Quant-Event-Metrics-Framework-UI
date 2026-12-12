import { NextRequest, NextResponse } from "next/server";
import Groq from "groq-sdk";

const PREFERRED_MODELS = [
  "llama-3.3-70b-versatile",
  "llama-3.1-8b-instant",
  "gemma2-9b-it",
  "mixtral-8x7b-32768",
];

let _groq: Groq | null = null;
let _resolvedModel: string | null = null;

function getGroq(): Groq {
  if (!process.env.GROQ_API_KEY) {
    throw new Error("GROQ_API_KEY is not set. Add it to .env.local");
  }
  if (!_groq) _groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
  return _groq;
}

async function getModel(): Promise<string> {
  if (_resolvedModel) return _resolvedModel;
  const groq = getGroq();
  try {
    const available = new Set((await groq.models.list()).data.map((m) => m.id));
    const skip = ["whisper", "guard", "orpheus", "safeguard"];
    for (const m of PREFERRED_MODELS) {
      if (available.has(m)) {
        _resolvedModel = m;
        return m;
      }
    }
    const chatModels = [...available].filter((m) => !skip.some((s) => m.includes(s)));
    if (chatModels.length) {
      _resolvedModel = chatModels[0];
      return chatModels[0];
    }
  } catch {
    // fall through to default
  }
  _resolvedModel = PREFERRED_MODELS[0];
  return _resolvedModel;
}

function buildPrompt(ticker: string, start: string, end: string, metrics: Record<string, unknown>): string {
  const m = metrics as {
    growth?: { total_return: number; cagr: number };
    risk?: { annualized_volatility: number; downside_volatility: number; max_drawdown: number };
    risk_adjusted?: { sharpe_ratio: number | null; sortino_ratio: number | null; calmar_ratio: number | null };
    tail_risk?: { skewness: number; excess_kurtosis: number; var_95: number; cvar_95: number };
    market_sensitivity?: { market_benchmark: string; beta: number; alpha_annual: number; r_squared: number };
    stability?: { max_drawdown_duration_days: number; recovery_time_days: number };
    drawdown_events?: { total_events: number };
    investment?: { total_return_pct: number; max_daily_gain: number; max_daily_loss: number };
  };

  const lines: string[] = [
    `You are a quantitative analyst. Analyze the following historical performance metrics for ${ticker} from ${start} to ${end} and provide:`,
    `1. A concise verdict on the stock's historical quality (2-3 sentences)`,
    `2. Key strengths (bullet points)`,
    `3. Key weaknesses / risks (bullet points)`,
    `4. Future potential outlook (2-3 sentences based on these metrics — be measured, not overly bullish or bearish)`,
    ``,
    `Be direct and data-driven. Refer to specific numbers where relevant. Do not add disclaimers about past performance.`,
    ``,
    `--- METRICS ---`,
  ];

  if (m.growth) {
    lines.push(`Growth: Total Return = ${(m.growth.total_return * 100).toFixed(2)}%, CAGR = ${(m.growth.cagr * 100).toFixed(2)}%`);
  }
  if (m.risk) {
    lines.push(`Risk: Ann. Volatility = ${(m.risk.annualized_volatility * 100).toFixed(2)}%, Downside Vol = ${(m.risk.downside_volatility * 100).toFixed(2)}%, Max Drawdown = ${(m.risk.max_drawdown * 100).toFixed(2)}%`);
  }
  if (m.risk_adjusted) {
    lines.push(`Risk-Adjusted: Sharpe = ${m.risk_adjusted.sharpe_ratio?.toFixed(2) ?? "N/A"}, Sortino = ${m.risk_adjusted.sortino_ratio?.toFixed(2) ?? "N/A"}, Calmar = ${m.risk_adjusted.calmar_ratio?.toFixed(2) ?? "N/A"}`);
  }
  if (m.tail_risk) {
    lines.push(`Tail Risk: Skewness = ${m.tail_risk.skewness.toFixed(3)}, Excess Kurtosis = ${m.tail_risk.excess_kurtosis.toFixed(3)}, VaR(95%) = ${(m.tail_risk.var_95 * 100).toFixed(2)}%, CVaR(95%) = ${(m.tail_risk.cvar_95 * 100).toFixed(2)}%`);
  }
  if (m.market_sensitivity) {
    lines.push(`Market vs ${m.market_sensitivity.market_benchmark}: Beta = ${m.market_sensitivity.beta.toFixed(2)}, Alpha (ann.) = ${(m.market_sensitivity.alpha_annual * 100).toFixed(2)}%, R² = ${m.market_sensitivity.r_squared.toFixed(3)}`);
  }
  if (m.stability) {
    lines.push(`Stability: Max Drawdown Duration = ${m.stability.max_drawdown_duration_days} days, Recovery Time = ${m.stability.recovery_time_days} days`);
  }
  if (m.drawdown_events) {
    lines.push(`Drawdown Events: ${m.drawdown_events.total_events} total events`);
  }
  if (m.investment) {
    lines.push(`Investment: Total Return = ${m.investment.total_return_pct.toFixed(2)}%, Max Daily Gain = ${(m.investment.max_daily_gain * 100).toFixed(2)}%, Max Daily Loss = ${(m.investment.max_daily_loss * 100).toFixed(2)}%`);
  }

  return lines.join("\n");
}

export async function POST(req: NextRequest) {
  try {
    const { ticker, start_date, end_date, metrics } = await req.json();

    if (!ticker || !metrics) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const prompt = buildPrompt(ticker, start_date, end_date, metrics);
    const model = await getModel();
    const groq = getGroq();

    const completion = await groq.chat.completions.create({
      model,
      messages: [{ role: "user", content: prompt }],
      temperature: 0.4,
      max_tokens: 600,
    });

    const verdict = completion.choices[0]?.message?.content ?? "No response from model.";
    return NextResponse.json({ verdict });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
