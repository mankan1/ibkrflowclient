import React, { useMemo, useState } from "react";
import { useFeed } from "../flow/FeedContext";
import BlockRow from "../components/BlockRow";
import { KnobBar, Knob } from "../components/Knobs";

export default function BlocksScreen() {
  const { blocks } = useFeed();
  const [minQty, setMinQty] = useState(0);
  const rows = useMemo(() => blocks.filter(m => (m.qty ?? 0) >= minQty), [blocks, minQty]);

  return (
    <div className="screen">
      <h1>Blocks</h1>
      <KnobBar title="Min Qty:">
        {[-100,-10,0,10,100].map(n => (
          <Knob key={n} label={`${n}`} active={minQty===n} onClick={()=>setMinQty(n)} />
        ))}
      </KnobBar>
      <div className="cards">
        {rows.length ? rows.map((m, i) => <BlockRow key={i} m={m} />) : <div className="empty">no blocks yet</div>}
      </div>
    </div>
  );
}

