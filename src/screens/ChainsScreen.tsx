import React, { useEffect, useState } from "react";
import { useFeed } from "../flow/FeedContext";

export default function ChainsScreen() {
  const { chains, refreshChains } = useFeed();
  const [symbols, setSymbols] = useState("AAPL,NVDA,MSFT");

  useEffect(() => { refreshChains(symbols); }, []); // first mount

  return (
    <div className="screen">
      <h1>Chains (expirations)</h1>
      <div className="controls">
        <input value={symbols} onChange={e=>setSymbols(e.target.value)} />
        <button onClick={()=>refreshChains(symbols)}>Load</button>
        <button onClick={()=>refreshChains(symbols)}>Refresh</button>
      </div>

      {chains.map((c) => (
        <div key={c.symbol} className="chain">
          <div className="chain-title"><b>{c.symbol}</b> <span className="muted">(conid {c.conid ?? "?"})</span></div>
          <div className="exps">{c.expirations.join(", ")}</div>
        </div>
      ))}
    </div>
  );
}

