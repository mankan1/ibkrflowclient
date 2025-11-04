import { API_BASE } from "./config";

async function getJson<T>(path: string): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`);
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
  return res.json();
}

export type EquityTS = { symbol: string; last?: number; bid?: number; ask?: number; iv?: number; ts?: number };
export type OptionTS = { underlying: string; expiration: string; strike: number; right: "C" | "P" | "CALL" | "PUT"; last?: number; bid?: number; ask?: number; ts?: number };
export type ChainRow = { symbol: string; conid?: string; expirations: string[] };

export const fetchEquityTS = () => getJson<EquityTS[]>("/api/flow/equity_ts");
export const fetchOptionsTS = () => getJson<OptionTS[]>("/api/flow/options_ts");
export const fetchSweeps    = () => getJson<any[]>("/api/flow/sweeps");
export const fetchBlocks    = () => getJson<any[]>("/api/flow/blocks");
export const fetchWatchlist = () => getJson<{ equities: string[]; options: any[] }>("/watchlist");
export const fetchChains    = (symbols: string[]) =>
  getJson<ChainRow[]>(`/api/flow/chains?symbols=${encodeURIComponent(symbols.join(","))}`);

