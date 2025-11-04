import React, { useState } from "react";
import { FeedProvider } from "./src/flow/FeedContext";
import OptionsTSScreen from "./src/screens/OptionsTSScreen";
import EquityTSScreen from "./src/screens/EquityTSScreen";
import SweepsScreen from "./src/screens/SweepsScreen";
import BlocksScreen from "./src/screens/BlocksScreen";
import ChainsScreen from "./src/screens/ChainsScreen";
import WatchlistScreen from "./src/screens/WatchlistScreen";
import "./styles.css";

const tabs = ["Options T&S","Equity T&S","Sweeps","Blocks","Chains","Watchlist"] as const;
type Tab = typeof tabs[number];

export default function App() {
  const [tab, setTab] = useState<Tab>("Equity T&S");

  return (
    <FeedProvider>
      <div className="app">
        <header><div className="brand">TradeFlash</div></header>

        <nav className="tabs">
          {tabs.map(t =>
            <button key={t} className={`tab ${t===tab?"active":""}`} onClick={()=>setTab(t)}>{t}</button>
          )}
        </nav>

        <main>
          {tab==="Equity T&S" && <EquityTSScreen />}
          {tab==="Options T&S" && <OptionsTSScreen />}
          {tab==="Sweeps" && <SweepsScreen />}
          {tab==="Blocks" && <BlocksScreen />}
          {tab==="Chains" && <ChainsScreen />}
          {tab==="Watchlist" && <WatchlistScreen />}
        </main>
      </div>
    </FeedProvider>
  );
}

