"use client";
import { useEffect, useState } from "react";
import { supabaseBrowser } from "@/lib/supabase/client";
import { STAGES } from "@/lib/types";
export default function Analytics() {
  const [d, setD] = useState<{ stages: Record<string, number>; usage: Record<string, number>; days: [string, number][]; avg: number; total: number } | null>(null);
  useEffect(() => { (async () => {
    const sb = supabaseBrowser(); const [c, u] = await Promise.all([sb.from("pw_contacts").select("stage,score"), sb.from("pw_usage_events").select("kind,credits,created_at").order("created_at")]);
    const stages: Record<string, number> = {}; let sum = 0; (c.data ?? []).forEach((r) => { stages[r.stage] = (stages[r.stage] ?? 0) + 1; sum += r.score; });
    const usage: Record<string, number> = {}; const days: Record<string, number> = {}; (u.data ?? []).forEach((e) => { usage[e.kind] = (usage[e.kind] ?? 0) + e.credits; const k = e.created_at.slice(0, 10); days[k] = (days[k] ?? 0) + e.credits; });
    const n = c.data?.length ?? 0; setD({ stages, usage, days: Object.entries(days).slice(-14), avg: n ? Math.round(sum / n) : 0, total: n });
  })(); }, []);
  if (!d) return <p role="status" className="text-ink2">Loading…</p>;
  const conv = (s: string) => (d.total ? Math.round(((d.stages[s] ?? 0) / d.total) * 100) : 0); const maxDay = Math.max(1, ...d.days.map((x) => x[1]));
  return (<div className="mx-auto max-w-5xl"><h1 className="text-4xl font-semibold">Analytics</h1>
    <div className="mt-6 grid gap-4 sm:grid-cols-4">{[["Contacts", d.total], ["Avg lead score", d.avg], ["Reply rate", conv("replied") + "%"], ["Meeting rate", conv("meeting") + "%"]].map(([l, n]) => <div key={l as string} className="card p-5"><div className="text-sm text-ink2">{l}</div><div className="font-display text-3xl font-semibold">{n}</div></div>)}</div>
    <div className="mt-6 grid gap-6 lg:grid-cols-2"><div className="card p-6"><h2 className="mb-4 text-xl font-semibold">Funnel</h2>{STAGES.map((s) => <div key={s} className="mb-2 flex items-center gap-3"><span className="w-24 text-sm capitalize">{s}</span><div className="h-5 flex-1 rounded bg-sand"><div className="h-full rounded bg-ink" style={{ width: conv(s) + "%" }} /></div><span className="w-10 text-right text-sm">{d.stages[s] ?? 0}</span></div>)}</div>
      <div className="card p-6"><h2 className="mb-4 text-xl font-semibold">Credits used (last 14 active days)</h2>{d.days.length === 0 ? <p className="text-ink2">No usage yet.</p> : <div className="flex h-40 items-end gap-1.5">{d.days.map(([k, v]) => <div key={k} className="flex flex-1 flex-col items-center justify-end" title={`${k}: ${v}`}><div className="w-full rounded-t bg-ink" style={{ height: (v / maxDay) * 100 + "%" }} /></div>)}</div>}
        <ul className="mt-4 text-sm text-ink2">{Object.entries(d.usage).map(([k, v]) => <li key={k}>{k.replace("_", " ")}: {v} credits</li>)}</ul></div></div></div>);
}
