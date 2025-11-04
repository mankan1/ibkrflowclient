import type { ChainResp } from "../types/flow";

export function normalizeChains(input: unknown): ChainResp[] {
  // New server shape: already an array of rows
  if (Array.isArray(input)) {
    return input
      .filter(r => r && typeof r === "object")
      .map((r: any): ChainResp => ({
        symbol: String(r.symbol ?? ""),
        conid:  r.conid ?? "",
        expirations: Array.isArray(r.expirations) ? r.expirations : [],
      }));
  }
  // Back-compat: object map like { AAPL: {conid, expirations} } or { AAPL: [expirations] }
  if (input && typeof input === "object") {
    return Object.entries(input as Record<string, any>).map(([symbol, v]) => {
      if (v && typeof v === "object" && !Array.isArray(v)) {
        return {
          symbol,
          conid: v.conid ?? "",
          expirations: Array.isArray(v.expirations) ? v.expirations : [],
        };
      }
      return { symbol, conid: "", expirations: Array.isArray(v) ? v : [] };
    });
  }
  return [];
}

