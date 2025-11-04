import React, { useMemo, useState } from "react";
import { useFeed } from "../flow/FeedContext";
import SweepRow from "../components/SweepRow";
import { KnobBar, Knob } from "../components/Knobs";

export default function SweepsScreen() {
  const { sweeps } = useFeed();
  const [minQty, setMinQty] = useState(0);

  const rows = useMemo(() => sweeps.filter(m => (m.qty ?? 0) >= minQty), [sweeps, minQty]);

  return (
    <div className="screen">
      <h1>Sweeps</h1>
      <KnobBar title="Min Qty:">
        {[-100,-10,0,10,100].map(n => (
          <Knob key={n} label={`${n}`} active={minQty===n} onClick={()=>setMinQty(n)} />
        ))}
      </KnobBar>
      <div className="cards">
        {rows.length ? rows.map((m, i) => <SweepRow key={i} m={m} />) : <div className="empty">no sweeps yet</div>}
      </div>
    </div>
  );
}

