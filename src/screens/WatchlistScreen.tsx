import React, { useEffect, useState } from "react";
import { API_BASE } from "../config";

export default function WatchlistScreen() {
  const [wl, setWl] = useState<any>({ equities:[], options:[] });

  const reload = async () => {
    try {
      const r = await fetch(`${API_BASE}/watchlist`);
      const j = await r.json();
      setWl(j ?? {equities:[], options:[]});
    } catch {}
  };
  useEffect(()=>{ reload(); },[]);

  return (
    <div className="screen">
      <h1>Watchlist</h1>
      <h3>Equities</h3>
      <pre>{JSON.stringify(wl.equities, null, 2)}</pre>
      <h3>Options</h3>
      <pre>{JSON.stringify(wl.options, null, 2)}</pre>
      <button onClick={reload}>Refresh</button>
    </div>
  );
}

