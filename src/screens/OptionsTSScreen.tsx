import React, { useMemo, useState } from "react";
import { useFeed } from "../flow/FeedContext";
import OptionRow from "../components/OptionRow";
import { KnobBar, Knob } from "../components/Knobs";

export default function OptionsTSScreen() {
  const { options } = useFeed();
  const [mult, setMult] = useState<0|10|100|0>(0); // placeholder (qty not in ticks yet)

  const rows = useMemo(() => options, [options]);

  return (
    <div className="screen">
      <h1>Options (live)</h1>
      <KnobBar title="Multiples:">
        {[0,10,100].map(n => (
          <Knob key={n} label={n===0?"Any":`×${n}`} active={mult===n} onClick={()=>setMult(n as any)} />
        ))}
      </KnobBar>
      <div className="list">
        {rows.map((r, i) => <OptionRow key={`${r.underlying}_${r.expiration}_${r.strike}_${r.right}_${i}`} r={r} />)}
      </div>
    </div>
  );
}

