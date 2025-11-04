import React from "react";

export function KnobBar({ title, children }:{title:string; children:React.ReactNode}) {
  return (
    <div className="knobbar">
      <div className="kb-title">{title}</div>
      <div className="kb-items">{children}</div>
    </div>
  );
}
export function Knob({ label, active, onClick }:{label:string; active?:boolean; onClick:()=>void}) {
  return (
    <button className={`knob ${active ? "active" : ""}`} onClick={onClick}>{label}</button>
  );
}

