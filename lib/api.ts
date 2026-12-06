import type { MetricsResponse, SeriesResponse, MarketSeriesResponse } from "@/types";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "https://quant-metrics-api.onrender.com";

async function apiFetch<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, { next: { revalidate: 300 } });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: res.statusText }));
    throw new Error(err.detail || "API error");
  }
  return res.json();
}

export function fetchMetrics(
  ticker: string,
  startDate: string,
  endDate: string,
  initialCapital = 100000
): Promise<MetricsResponse> {
  const params = new URLSearchParams({
    start_date: startDate,
    end_date: endDate,
    initial_capital: String(initialCapital),
  });
  return apiFetch(`/metrics/${ticker}?${params}`);
}

export function fetchSeries(
  ticker: string,
  startDate: string,
  endDate: string,
  initialCapital = 100000
): Promise<SeriesResponse> {
  const params = new URLSearchParams({
    start_date: startDate,
    end_date: endDate,
    initial_capital: String(initialCapital),
  });
  return apiFetch(`/series/${ticker}?${params}`);
}

export function fetchMarketSeries(
  ticker: string,
  startDate: string,
  endDate: string
): Promise<MarketSeriesResponse> {
  const params = new URLSearchParams({ start_date: startDate, end_date: endDate });
  return apiFetch(`/series/${ticker}/market?${params}`);
}
