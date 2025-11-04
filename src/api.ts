export async function jget<T=any>(path:string):Promise<T>{
  const r = await fetch(`${path.startsWith("http")? "":API_BASE}${path}`);
  if (!r.ok) throw new Error(`${r.status} ${path}`);
  return r.json();
}
import { API_BASE } from "./config";

export const fetchEquityTS  = () => jget("/api/flow/equity_ts");
export const fetchOptionsTS = () => jget("/api/flow/options_ts");
export const fetchSweeps    = () => jget("/api/flow/sweeps");
export const fetchBlocks    = () => jget("/api/flow/blocks");
export const fetchChains    = (symbols?:string) => jget(`/api/flow/chains${symbols?`?symbols=${encodeURIComponent(symbols)}`:""}`);
export const fetchWatchlist = () => jget("/watchlist");

