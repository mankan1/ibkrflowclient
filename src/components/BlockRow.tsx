import React from "react";
import type { BlockMsg } from "../flow/FeedContext";

export default function BlockRow({ m }: { m: BlockMsg }) {
  const head = `BLOCK • ${(m.symbol||m.ticker||"-")} • ${m.right||""} ${m.strike??""}`;
  const exp  = m.exp || m.expiration || "";
  return (
    <div className="card">
      <div className="title">{head}</div>
      <div className="sub">
        {String(m.side||"").toUpperCase()} · {m.qty??"-"} @ {fmt(m.price)} · ${fmt(m.notional)} · {exp}
      </div>
      <div className="tag">{m.src||"tradier"}</div>
    </div>
  );
}
const fmt = (x:any)=> x==null? "-" : (typeof x==="number"? x.toLocaleString(): String(x));

