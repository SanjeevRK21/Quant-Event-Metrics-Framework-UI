import type { MetricsResponse, SeriesResponse, MarketSeriesResponse } from "@/types";

export const DEMO_TICKER = "AAPL";
export const DEMO_START = "2020-01-02";
export const DEMO_END = "2024-12-31";

// Deterministic LCG pseudo-random number generator.
// Returns a value in [-1, 1].
function lcgRand(seed: number): { value: number; next: number } {
  const next = ((seed * 1664525 + 1013904223) | 0) >>> 0;
  const value = (next / 0xffffffff) * 2 - 1;
  return { value, next };
}

function generateTradingDates(start: string, end: string): string[] {
  const dates: string[] = [];
  const cur = new Date(start);
  const endDate = new Date(end);
  while (cur <= endDate) {
    const day = cur.getDay();
    if (day !== 0 && day !== 6) {
      dates.push(cur.toISOString().slice(0, 10));
    }
    cur.setDate(cur.getDate() + 1);
  }
  return dates;
}

function generatePrices(dates: string[]): number[] {
  // Control points: (index → target price)
  // 2020-01-02: ~75
  // 2020-03-23 (~58 trading days in): ~51 (crash ~32%)
  // 2021-12-31 (~503 trading days in): ~177
  // 2022-12-30 (~756 trading days in): ~130 (pull-back ~27%)
  // 2023-12-29 (~1007 trading days in): ~192
  // 2024-12-31 (~1257 trading days in): ~248
  const controlPrices: Record<number, number> = {
    0: 75.09,
    58: 51.0,
    503: 177.0,
    756: 130.0,
    1007: 192.0,
    1257: 248.0,
  };

  const controlIndices = Object.keys(controlPrices)
    .map(Number)
    .sort((a, b) => a - b);

  // Build a base "trend" price for each date by interpolating between control points
  function trendPrice(i: number): number {
    for (let k = 0; k < controlIndices.length - 1; k++) {
      const i0 = controlIndices[k];
      const i1 = controlIndices[k + 1];
      if (i >= i0 && i <= i1) {
        const t = (i - i0) / (i1 - i0);
        return controlPrices[i0] + t * (controlPrices[i1] - controlPrices[i0]);
      }
    }
    return controlPrices[controlIndices[controlIndices.length - 1]];
  }

  const prices: number[] = new Array(dates.length);
  let seed = 42;
  let price = 75.09;

  for (let i = 0; i < dates.length; i++) {
    if (i === 0) {
      prices[i] = price;
      continue;
    }
    const { value, next } = lcgRand(seed);
    seed = next;
    // Annualised vol ~31% → daily vol ~31%/sqrt(252) ≈ 1.95%
    const dailyVol = 0.0195;
    // Drift toward the trend price to stay on track
    const target = trendPrice(i);
    const drift = (Math.log(target) - Math.log(price)) / (dates.length - i + 1);
    const dailyReturn = drift + value * dailyVol;
    price = price * Math.exp(dailyReturn);
    prices[i] = Math.max(price, 1);
  }
  return prices;
}

function generateSeries(dates: string[], prices: number[], initialCapital: number): SeriesResponse["series"] {
  const n = dates.length;

  // Daily returns
  const dailyReturns: number[] = new Array(n).fill(0);
  for (let i = 1; i < n; i++) {
    dailyReturns[i] = prices[i] / prices[i - 1] - 1;
  }

  // Cumulative returns
  const cumReturns: number[] = new Array(n);
  for (let i = 0; i < n; i++) {
    cumReturns[i] = prices[i] / prices[0] - 1;
  }

  // Drawdown series
  const drawdown: number[] = new Array(n).fill(0);
  let peak = prices[0];
  for (let i = 0; i < n; i++) {
    if (prices[i] > peak) peak = prices[i];
    drawdown[i] = prices[i] / peak - 1;
  }

  // Rolling 30-day volatility (annualised)
  const rollingVol: number[] = new Array(n).fill(0);
  for (let i = 29; i < n; i++) {
    const window = dailyReturns.slice(i - 29, i + 1);
    const mean = window.reduce((a, b) => a + b, 0) / 30;
    const variance = window.reduce((a, b) => a + (b - mean) ** 2, 0) / 29;
    rollingVol[i] = Math.sqrt(variance * 252);
  }

  // Rolling 30-day Sharpe
  const riskFreeDaily = 0.04 / 252;
  const rollingSharpe: number[] = new Array(n).fill(0);
  for (let i = 29; i < n; i++) {
    const window = dailyReturns.slice(i - 29, i + 1);
    const mean = window.reduce((a, b) => a + b, 0) / 30;
    const variance = window.reduce((a, b) => a + (b - mean) ** 2, 0) / 29;
    const vol = Math.sqrt(variance);
    rollingSharpe[i] = vol === 0 ? 0 : ((mean - riskFreeDaily) / vol) * Math.sqrt(252);
  }

  // Portfolio value
  const portfolioValue: number[] = new Array(n);
  for (let i = 0; i < n; i++) {
    portfolioValue[i] = initialCapital * (1 + cumReturns[i]);
  }

  return {
    prices: dates.map((d, i) => ({ date: d, price: parseFloat(prices[i].toFixed(2)) })),
    cumulative_returns: dates.map((d, i) => ({ date: d, value: parseFloat(cumReturns[i].toFixed(4)) })),
    daily_returns: dates.map((d, i) => ({ date: d, value: parseFloat(dailyReturns[i].toFixed(4)) })),
    rolling_volatility: dates.map((d, i) => ({ date: d, value: parseFloat(rollingVol[i].toFixed(4)) })),
    rolling_sharpe: dates.map((d, i) => ({ date: d, value: parseFloat(rollingSharpe[i].toFixed(4)) })),
    drawdown: dates.map((d, i) => ({ date: d, value: parseFloat(drawdown[i].toFixed(4)) })),
    portfolio_value: dates.map((d, i) => ({ date: d, value: parseFloat(portfolioValue[i].toFixed(2)) })),
  };
}

function generateMarketScatter(dailyReturns: number[]): { market_return: number; stock_return: number }[] {
  // Simulate market returns correlated with stock returns at beta ~1.19
  const beta = 1.19;
  const idioVol = 0.012;
  let seed = 999;
  return dailyReturns.slice(1).map((r) => {
    const { value, next } = lcgRand(seed);
    seed = next;
    const marketReturn = (r - value * idioVol) / beta;
    return {
      market_return: parseFloat(marketReturn.toFixed(4)),
      stock_return: parseFloat(r.toFixed(4)),
    };
  });
}

// --- Build all data at module load time ---

const DATES = generateTradingDates(DEMO_START, DEMO_END);
const PRICES = generatePrices(DATES);
const SERIES_DATA = generateSeries(DATES, PRICES, 100000);
const DAILY_RETURNS = PRICES.map((p, i) => (i === 0 ? 0 : p / PRICES[i - 1] - 1));

export const demoMetrics: MetricsResponse = {
  ticker: DEMO_TICKER,
  start_date: DEMO_START,
  end_date: DEMO_END,
  metrics: {
    growth: {
      total_return: 2.42,
      cagr: 0.278,
    },
    risk: {
      annualized_volatility: 0.312,
      downside_volatility: 0.218,
      max_drawdown: -0.332,
    },
    risk_adjusted: {
      sharpe_ratio: 1.14,
      sortino_ratio: 1.63,
      calmar_ratio: 0.84,
    },
    tail_risk: {
      skewness: -0.21,
      excess_kurtosis: 3.47,
      var_95: -0.0298,
      cvar_95: -0.0461,
    },
    market_sensitivity: {
      market_benchmark: "^GSPC",
      beta: 1.19,
      alpha_annual: 0.112,
      r_squared: 0.631,
    },
    stability: {
      max_drawdown_duration_days: 364,
      recovery_time_days: 198,
    },
    drawdown_events: {
      total_events: 7,
      events: [
        {
          peak_date: "2020-02-19",
          trough_date: "2020-03-23",
          recovery_date: "2020-08-19",
          drawdown_pct: -32.0,
          drawdown_duration_days: 33,
          recovery_time_days: 149,
        },
        {
          peak_date: "2021-01-25",
          trough_date: "2021-03-08",
          recovery_date: "2021-04-26",
          drawdown_pct: -17.3,
          drawdown_duration_days: 42,
          recovery_time_days: 49,
        },
        {
          peak_date: "2021-09-07",
          trough_date: "2021-10-04",
          recovery_date: "2021-10-21",
          drawdown_pct: -8.2,
          drawdown_duration_days: 27,
          recovery_time_days: 17,
        },
        {
          peak_date: "2022-01-04",
          trough_date: "2022-06-16",
          recovery_date: "2023-04-04",
          drawdown_pct: -27.3,
          drawdown_duration_days: 164,
          recovery_time_days: 292,
        },
        {
          peak_date: "2023-07-19",
          trough_date: "2023-10-26",
          recovery_date: "2024-01-24",
          drawdown_pct: -13.7,
          drawdown_duration_days: 99,
          recovery_time_days: 90,
        },
        {
          peak_date: "2024-07-15",
          trough_date: "2024-08-05",
          recovery_date: "2024-10-15",
          drawdown_pct: -9.6,
          drawdown_duration_days: 21,
          recovery_time_days: 71,
        },
        {
          peak_date: "2024-10-15",
          trough_date: "2024-11-01",
          recovery_date: "2024-11-14",
          drawdown_pct: -4.8,
          drawdown_duration_days: 17,
          recovery_time_days: 13,
        },
      ],
    },
    investment: {
      initial_capital: 100000,
      final_value: 342000,
      total_return_pct: 242.0,
      min_value: 72100,
      min_value_date: "2020-03-23",
      max_value: 371800,
      max_value_date: "2024-12-26",
      max_daily_gain: 7230,
      max_daily_gain_date: "2020-07-31",
      max_daily_loss: -6890,
      max_daily_loss_date: "2020-03-16",
    },
  },
};

export const demoSeries: SeriesResponse = {
  ticker: DEMO_TICKER,
  start_date: DEMO_START,
  end_date: DEMO_END,
  rolling_window: 30,
  series: SERIES_DATA,
};

export const demoMarketSeries: MarketSeriesResponse = {
  ticker: DEMO_TICKER,
  market_benchmark: "^GSPC",
  start_date: DEMO_START,
  end_date: DEMO_END,
  scatter: generateMarketScatter(DAILY_RETURNS),
};
