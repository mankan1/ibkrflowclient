import React from "react";
import type { EquityTick } from "../flow/FeedContext";

export default function EquityRow({ r }: { r: EquityTick }) {
  return (
    <div className="row">
      <div className="sym">{r.symbol}</div>
      <div className="kv">Last: <b>{fmt(r.last)}</b></div>
      <div className="kv">Bid: {fmt(r.bid)}</div>
      <div className="kv">Ask: {fmt(r.ask)}</div>
      <div className="kv">IV: {fmt(r.iv)}</div>
    </div>
  );
}
const fmt = (x:any)=> x===undefined||x===null? "-" : (typeof x==="number"? x.toFixed(2): String(x));

