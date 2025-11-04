import React from "react";
import type { OptionTick } from "../flow/FeedContext";

export default function OptionRow({ r }: { r: OptionTick }) {
  return (
    <div className="row">
      <div className="sym">{r.underlying}</div>
      <div className="kv">{r.expiration}</div>
      <div className="kv">{r.strike}{String(r.right).toUpperCase()}</div>
      <div className="kv">Last: {fmt(r.last)}</div>
      <div className="kv">Bid: <b>{fmt(r.bid)}</b></div>
      <div className="kv">Ask: {fmt(r.ask)}</div>
    </div>
  );
}
const fmt = (x:any)=> x===undefined||x===null? "-" : (typeof x==="number"? x.toFixed(2): String(x));

