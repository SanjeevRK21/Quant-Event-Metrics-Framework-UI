export interface MetricsResponse {
  ticker: string;
  start_date: string;
  end_date: string;
  metrics: {
    growth?: {
      total_return: number;
      cagr: number;
    };
    risk?: {
      annualized_volatility: number;
      downside_volatility: number;
      max_drawdown: number;
    };
    risk_adjusted?: {
      sharpe_ratio: number | null;
      sortino_ratio: number | null;
      calmar_ratio: number | null;
    };
    tail_risk?: {
      skewness: number;
      excess_kurtosis: number;
      var_95: number;
      cvar_95: number;
    };
    market_sensitivity?: {
      market_benchmark: string;
      beta: number;
      alpha_annual: number;
      r_squared: number;
    };
    stability?: {
      max_drawdown_duration_days: number;
      recovery_time_days: number;
    };
    drawdown_events?: {
      total_events: number;
      events: DrawdownEvent[];
    };
    investment?: {
      initial_capital: number;
      final_value: number;
      total_return_pct: number;
      min_value: number;
      min_value_date: string;
      max_value: number;
      max_value_date: string;
      max_daily_gain: number;
      max_daily_gain_date: string;
      max_daily_loss: number;
      max_daily_loss_date: string;
    };
  };
}

export interface DrawdownEvent {
  peak_date: string;
  trough_date: string;
  recovery_date: string | null;
  drawdown_pct: number;
  drawdown_duration_days: number;
  recovery_time_days: number | null;
}

export interface SeriesPoint {
  date: string;
  value: number;
}

export interface PricePoint {
  date: string;
  price: number;
}

export interface ScatterPoint {
  market_return: number;
  stock_return: number;
}

export interface SeriesResponse {
  ticker: string;
  start_date: string;
  end_date: string;
  rolling_window: number;
  series: {
    prices: PricePoint[];
    cumulative_returns: SeriesPoint[];
    daily_returns: SeriesPoint[];
    rolling_volatility: SeriesPoint[];
    rolling_sharpe: SeriesPoint[];
    drawdown: SeriesPoint[];
    portfolio_value: SeriesPoint[];
  };
}

export interface MarketSeriesResponse {
  ticker: string;
  market_benchmark: string;
  start_date: string;
  end_date: string;
  scatter: ScatterPoint[];
}
