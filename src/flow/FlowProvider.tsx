import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { WS_URL } from "../config";
import { fetchBlocks, fetchChains, fetchEquityTS, fetchOptionsTS, fetchSweeps, fetchWatchlist, type ChainRow, type EquityTS, type OptionTS } from "../api";

type Channel = "equity_ts" | "options_ts" | "sweeps" | "blocks" | "chains";
type AnyRow = EquityTS | OptionTS | any;

type FlowState = {
  data: Record<Channel, AnyRow[]>;
  ready: Record<Channel, boolean>;
  refresh: (ch: Channel) => Promise<void>;
  setChainsSymbols: (syms: string[]) => void;
  getChainsSymbols: () => string[];
};

const FlowCtx = createContext<FlowState | null>(null);

export const FlowProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [data, setData] = useState<Record<Channel, AnyRow[]>>({
    equity_ts: [],
    options_ts: [],
    sweeps: [],
    blocks: [],
    chains: [],
  });
  const [ready, setReady] = useState<Record<Channel, boolean>>({
    equity_ts: false, options_ts: false, sweeps: false, blocks: false, chains: false,
  });

  const chainsSymbolsRef = useRef<string[]>(["AAPL","NVDA","MSFT"]);
  const wsRef = useRef<WebSocket | null>(null);

  const safeSet = useCallback((ch: Channel, rows: AnyRow[]) => {
    setData(prev => ({ ...prev, [ch]: Array.isArray(rows) ? rows : [] }));
    setReady(prev => ({ ...prev, [ch]: true }));
  }, []);

  const refresh = useCallback(async (ch: Channel) => {
    try {
      if (ch === "equity_ts")      safeSet("equity_ts", await fetchEquityTS());
      else if (ch === "options_ts")safeSet("options_ts", await fetchOptionsTS());
      else if (ch === "sweeps")    safeSet("sweeps", await fetchSweeps());
      else if (ch === "blocks")    safeSet("blocks", await fetchBlocks());
      else if (ch === "chains")    safeSet("chains", await fetchChains(chainsSymbolsRef.current));
    } catch {
      // keep silent; UI stays empty but mounted
      safeSet(ch as Channel, []);
    }
  }, [safeSet]);

  // Seed once on mount (HTTP)
  useEffect(() => {
    (async () => {
      // Optional: get watchlist to choose chain symbols automatically (fallback to defaults)
      try {
        const wl = await fetchWatchlist();
        const eq = Array.isArray(wl?.equities) && wl.equities.length ? wl.equities : chainsSymbolsRef.current;
        chainsSymbolsRef.current = eq.map(s => s.toUpperCase());
      } catch {}
      await Promise.all([
        refresh("equity_ts"),
        refresh("options_ts"),
        refresh("sweeps"),
        refresh("blocks"),
        refresh("chains"),
      ]);
    })();
  }, [refresh]);

  // WebSocket subscription (accepts both {topic,data} and {type,payload})
  useEffect(() => {
    const ws = new WebSocket(WS_URL);
    wsRef.current = ws;

    ws.onopen = () => {
      // no-op; server pushes automatically
    };
    ws.onmessage = (ev) => {
      try {
        const msg = JSON.parse(ev.data);
        // new shape
        if (msg && typeof msg === "object" && msg.topic && Array.isArray(msg.data)) {
          const ch = String(msg.topic) as Channel;
          if (["equity_ts","options_ts","sweeps","blocks"].includes(ch)) {
            safeSet(ch, msg.data);
          }
        }
        // legacy shape
        if (msg && typeof msg === "object" && msg.type && Array.isArray(msg.payload)) {
          const ch = String(msg.type) as Channel;
          if (["equity_ts","options_ts","sweeps","blocks"].includes(ch)) {
            safeSet(ch, msg.payload);
          }
        }
      } catch {}
    };
    ws.onerror = () => {};
    ws.onclose = () => { wsRef.current = null; };
    return () => { try { ws.close(); } catch {} };
  }, [safeSet]);

  const setChainsSymbols = useCallback((syms: string[]) => {
    chainsSymbolsRef.current = syms.map(s => s.toUpperCase());
    refresh("chains");
  }, [refresh]);

  const getChainsSymbols = useCallback(() => chainsSymbolsRef.current.slice(), []);

  const value = useMemo<FlowState>(() => ({
    data, ready, refresh, setChainsSymbols, getChainsSymbols
  }), [data, ready, refresh, setChainsSymbols, getChainsSymbols]);

  return <FlowCtx.Provider value={value}>{children}</FlowCtx.Provider>;
};

export function useFlow(ch: Channel) {
  const ctx = useContext(FlowCtx);
  if (!ctx) throw new Error("useFlow must be used inside <FlowProvider />");
  return {
    items: ctx.data[ch] || [],
    ready: !!ctx.ready[ch],
    refresh: ctx.refresh,
    setChainsSymbols: ctx.setChainsSymbols,
    getChainsSymbols: ctx.getChainsSymbols,
  };
}

