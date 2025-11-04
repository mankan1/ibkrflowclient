import React, {createContext, useContext, useEffect, useMemo, useRef, useState} from "react";
import { API_BASE, WS_URL } from "../config";

export type EquityTick = { symbol:string; last?:number; bid?:number; ask?:number; iv?:number; ts:number };
export type OptionTick = { underlying:string; expiration:string; strike:number; right:"C"|"P"|string; last?:number; bid?:number; ask?:number; ts:number };
export type SweepMsg  = { side?:string; qty?:number; price?:number; notional?:number; symbol?:string; exp?:string; strike?:number; right?:string; prints?:number; src?:string; ts?:number; [k:string]:any };
export type BlockMsg  = SweepMsg;

type FeedState = {
  equities: EquityTick[];
  options:  OptionTick[];
  sweeps:   SweepMsg[];
  blocks:   BlockMsg[];
  chains:   { symbol:string; conid?:string|number; expirations:string[] }[];
  refreshChains: (symbols:string) => Promise<void>;
};

const FeedCtx = createContext<FeedState | null>(null);
export const useFeed = () => {
  const ctx = useContext(FeedCtx);
  if (!ctx) throw new Error("useFeed must be inside <FeedProvider>");
  return ctx;
};

async function getJSON<T=any>(path:string): Promise<T> {
  const r = await fetch(`${API_BASE}${path}`);
  if (!r.ok) throw new Error(`${r.status} ${path}`);
  return r.json();
}

function normalizeEnvelope(msg:any) {
  // Accept either {topic,data} or {type,payload}
  if (msg?.topic && msg?.data) return { type: String(msg.topic), payload: msg.data };
  if (msg?.type && msg?.payload) return { type: String(msg.type),  payload: msg.payload };
  return { type: "", payload: msg };
}

export function FeedProvider({ children }:{children:React.ReactNode}) {
  const [equities, setEquities] = useState<EquityTick[]>([]);
  const [options,  setOptions]  = useState<OptionTick[]>([]);
  const [sweeps,   setSweeps]   = useState<SweepMsg[]>([]);
  const [blocks,   setBlocks]   = useState<BlockMsg[]>([]);
  const [chains,   setChains]   = useState<FeedState["chains"]>([]);
  const wsRef = useRef<WebSocket | null>(null);

  // Seed from REST so screens aren’t blank
  useEffect(() => {
    (async () => {
      try { setEquities(await getJSON("/api/flow/equity_ts")); } catch {}
      try { setOptions (await getJSON("/api/flow/options_ts")); } catch {}
      try { setSweeps  (await getJSON("/api/flow/sweeps")); } catch {}
      try { setBlocks  (await getJSON("/api/flow/blocks")); } catch {}
    })();
  }, []);

  // Live WS
  useEffect(() => {
    const ws = new WebSocket(WS_URL);
    wsRef.current = ws;

    ws.onmessage = (ev) => {
      try {
        const env = normalizeEnvelope(JSON.parse(ev.data));
        const t = env.type.toLowerCase();
        if (t.includes("equity_ts"))  setEquities(patchAppendUnique(env.payload, keyEquity));
        else if (t.includes("options_ts")) setOptions(patchAppendUnique(env.payload, keyOption));
        else if (t.includes("sweeps")) setSweeps(p => prependCap([...toArr(env.payload), ...p], 200));
        else if (t.includes("blocks")) setBlocks(p => prependCap([...toArr(env.payload), ...p], 200));
      } catch {}
    };
    return () => { try { ws.close(); } catch {} };
  }, []);

  const refreshChains = async (symbols:string) => {
    const s = encodeURIComponent(symbols);
    try {
      const arr = await getJSON<FeedState["chains"]>(`/api/flow/chains?symbols=${s}`);
      setChains(arr ?? []);
    } catch (e) { setChains([]); }
  };

  const value = useMemo<FeedState>(() => ({
    equities, options, sweeps, blocks, chains, refreshChains
  }), [equities, options, sweeps, blocks, chains]);

  return <FeedCtx.Provider value={value}>{children}</FeedCtx.Provider>;
}

// — helpers —
const toArr = (x:any) => Array.isArray(x) ? x : (x ? [x] : []);
const keyEquity = (r:EquityTick) => `${r.symbol}`;
const keyOption = (r:OptionTick)  => `${r.underlying}_${r.expiration}_${r.strike}_${r.right}`;

function patchAppendUnique<T>(payload:any, keyfn:(r:T)=>string) {
  const items = toArr(payload) as T[];
  return (prev:T[]) => {
    if (!items.length) return prev;
    const map = new Map(prev.map(r => [keyfn(r), r]));
    for (const it of items) map.set(keyfn(it), it);
    // keep recent-ish order by ts desc if present
    const out = Array.from(map.values());
    out.sort((a:any, b:any) => (b?.ts ?? 0) - (a?.ts ?? 0));
    return out.slice(0, 500);
  };
}
function prependCap<T>(arr:T[], cap=500) { return arr.slice(0, cap); }

