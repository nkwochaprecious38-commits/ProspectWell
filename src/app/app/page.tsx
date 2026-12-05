"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { supabaseBrowser } from "@/lib/supabase/client";
import { Meter, useProfile } from "@/lib/hooks";
import { STAGES } from "@/lib/types";

export default function Dashboard() {
  const { profile } = useProfile();
  const [d, setD] = useState<{ stages: Record<string, number>; tasks: number; lists: number; seqs: number; total: number } | null>(null);
  useEffect(() => { (async () => {
    const sb = supabaseBrowser();
    const [c, t, l, s] = await Promise.all([sb.from("pw_contacts").select("stage"), sb.from("pw_tasks").select("id", { count: "exact", head: true }).eq("done", false),
      sb.from("pw_lists").select("id", { count: "exact", head: true }), sb.from("pw_sequences").select("id", { count: "exact", head: true })]);
    const stages: Record<string, number> = {}; (c.data ?? []).forEach((r: { stage: string }) => (stages[r.stage] = (stages[r.stage] ?? 0) + 1));
    setD({ stages, tasks: t.count ?? 0, lists: l.count ?? 0, seqs: s.count ?? 0, total: c.data?.length ?? 0 });
  })(); }, []);
  const max = Math.max(1, ...Object.values(d?.stages ?? {}));
  return (<div className="mx-auto max-w-6xl">
    <h1 className="text-4xl font-semibold">Welcome{profile?.full_name ? `, ${profile.full_name.split(" ")[0]}` : ""}</h1>
    <p className="mt-1 text-ink2">Here is where your pipeline stands today.</p>
    {!d ? <p className="mt-8 text-ink2" role="status">Loading…</p> : <>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{[["Contacts", d.total, "/app/contacts"], ["Open tasks", d.tasks, "/app/tasks"], ["Lists", d.lists, "/app/lists"], ["Sequences", d.seqs, "/app/sequences"]].map(([l, n, h]) => (
        <Link key={l as string} href={h as string} className="card p-6 transition hover:-translate-y-0.5 hover:shadow-lg"><div className="text-sm text-ink2">{l}</div><div className="font-display text-4xl font-semibold">{n}</div></Link>))}</div>
      <div className="mt-6 grid gap-6 lg:grid-cols-[2fr_1fr]">
        <div className="card p-6"><h2 className="mb-4 text-xl font-semibold">Pipeline by stage</h2>
          {d.total === 0 ? <p className="text-ink2">No contacts yet. <Link href="/app/contacts" className="font-semibold underline">Add or import your first contacts</Link>.</p> :
            <div className="space-y-3">{STAGES.map((s) => (<div key={s} className="flex items-center gap-3"><span className="w-24 text-sm capitalize">{s}</span>
              <div className="h-6 flex-1 rounded bg-sand"><div className="h-full rounded bg-ink" style={{ width: ((d.stages[s] ?? 0) / max) * 100 + "%" }} /></div><span className="w-8 text-right text-sm">{d.stages[s] ?? 0}</span></div>))}</div>}</div>
        <div className="card p-6"><h2 className="mb-1 text-xl font-semibold">Credits</h2><p className="mb-4 text-sm capitalize text-ink2">{profile?.plan ?? "…"} plan</p>
          {profile && <Meter used={profile.credits_used} total={profile.credits_total} />}<Link href="/app/billing" className="btn btn-dark mt-5 w-full">Manage plan</Link></div></div></>}
  </div>);
}
