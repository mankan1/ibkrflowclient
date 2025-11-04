import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { API_BASE, WS_URL } from "../config";
type Topic = "equity_ts"|"options_ts"|"sweeps"|"blocks"|"watchlist";
type AnyRow = any;

type Ctx = {
  get: (topic:Topic)=>AnyRow[];
  refresh: (topic:Topic)=>Promise<void>;
  ready: boolean;
}
const FlowCtx = createContext<Ctx>({ get:()=>[], refresh: async()=>{}, ready:false });

export function FlowProvider({ children }:{children:React.ReactNode}){
  const [store,setStore] = useState<Record<string,AnyRow[]>>({});
  const [ready,setReady] = useState(false);

  async function refresh(topic:Topic){
    const map = {
      equity_ts:  "/api/flow/equity_ts",
      options_ts: "/api/flow/options_ts",
      sweeps:     "/api/flow/sweeps",
      blocks:     "/api/flow/blocks",
      watchlist:  "/watchlist",
    } as const;
    const r = await fetch(`${API_BASE}${map[topic]}`);
    const j = await r.json();
    setStore(s => ({ ...s, [topic]: j }));
  }

  useEffect(()=> {
    (async ()=>{ await Promise.all(["equity_ts","options_ts","sweeps","blocks","watchlist"].map(t=>refresh(t as Topic))); setReady(true); })();
    const ws = new WebSocket(WS_URL.replace(/^http/,"ws"));
    ws.onmessage = ev => {
      try {
        const { topic, data } = JSON.parse(ev.data);
        if (!topic) return;
        setStore(s => ({ ...s, [topic]: Array.isArray(data)? data : data ? [data] : [] }));
      } catch {}
    };
    return ()=>ws.close();
  },[]);

  const ctx = useMemo<Ctx>(()=>({
    get: (t)=> store[t] ?? [],
    refresh,
    ready
  }),[store, ready]);

  return <FlowCtx.Provider value={ctx}>{children}</FlowCtx.Provider>;
}
export const useFlow = (topic:Topic)=> {
  const { get, refresh, ready } = useContext(FlowCtx);
  return { items: get(topic), refresh: async()=>refresh(topic), ready };
};

