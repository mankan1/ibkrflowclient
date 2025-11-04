import React from "react";
import type { SweepMsg } from "../flow/FeedContext";

export default function SweepRow({ m }: { m: SweepMsg }) {
  const head = `${(m.side||"").toUpperCase()} • ${m.symbol||m.ticker||"-"} • ${m.right?`${m.right}`:""} ${m.strike??""}`;
  const exp  = m.exp || m.expiration || "";
  const prints = m.prints!=null ? `prints: ${m.prints}` : "";
  return (
    <div className="card">
      <div className="title">{head}</div>
      <div className="sub">
        {m.qty??"-"} @ {fmt(m.price)} · ${fmt(m.notional)} · {exp} {prints}
      </div>
      <div className="tag">{m.src||"tradier"}</div>
    </div>
  );
}
const fmt = (x:any)=> x==null? "-" : (typeof x==="number"? x.toLocaleString(): String(x));

