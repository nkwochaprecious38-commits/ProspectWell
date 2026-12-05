"use client";
import { useState } from "react";
const L = [
  { k: "Data", d: "Your own data, ProspectWell's database and external signals, unified in one place.", chips: ["Internal data", "ProspectWell Data", "External data"] },
  { k: "Intelligence", d: "The assistant learns your business, then researches accounts, ranks leads and drafts outreach.", chips: ["Profile", "Context center", "Agent memory"] },
  { k: "Execution", d: "Launch outreach from Workspace, or take it into the tools your team already lives in.", chips: ["Workspace", "Anywhere", "Builder Studio"] },
];
export default function Tabs() {
  const [i, setI] = useState(0); const t = L[i];
  return (
    <div className="card overflow-hidden">
      <div role="tablist" className="grid grid-cols-3 border-b border-sand2">
        {L.map((x, n) => (<button key={x.k} role="tab" aria-selected={n === i} onClick={() => setI(n)}
          className={`px-4 py-4 text-[15px] font-semibold transition ${n === i ? "bg-ink text-white" : "hover:bg-sand"}`}>{x.k}</button>))}
      </div>
      <div className="grid items-center gap-8 p-8 md:grid-cols-2 md:p-12">
        <div key={t.k} className="reveal"><h3 className="text-3xl font-semibold">{t.k}</h3><p className="mt-3 text-lg text-ink2">{t.d}</p></div>
        <div key={t.k + "c"} className="reveal grid gap-3">{t.chips.map((c, n) => (
          <div key={c} className="flex items-center gap-3 rounded-xl border border-sand2 bg-white px-4 py-3 font-medium">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-yellow text-sm font-bold">{n + 1}</span>{c}</div>))}</div>
      </div>
    </div>
  );
}
