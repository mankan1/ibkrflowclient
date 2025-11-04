import React from "react";
import { useFeed } from "../flow/FeedContext";
import EquityRow from "../components/EquityRow";

export default function EquityTSScreen() {
  const { equities } = useFeed();
  return (
    <div className="screen">
      <h1>Equities (live)</h1>
      <div className="list">
        {equities.map((r) => <EquityRow key={r.symbol} r={r} />)}
      </div>
    </div>
  );
}

