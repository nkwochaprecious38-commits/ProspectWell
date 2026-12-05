"use client";
import { useCallback, useEffect, useMemo, useState } from "react";
import { supabaseBrowser } from "@/lib/supabase/client";
import type { Step } from "@/lib/types";
type S = { id: string; name: string; status: "draft" | "active" | "paused"; steps: Step[] };
export default function Sequences() {
  const sb = useMemo(() => supabaseBrowser(), []); const [seqs, setSeqs] = useState<S[]>([]); const [lists, setLists] = useState<{ id: string; name: string }[]>([]);
  const [name, setName] = useState(""); const [steps, setSteps] = useState<Step[]>([{ type: "email", delay: 0, body: "" }]); const [msg, setMsg] = useState<{ ok: boolean; t: string } | null>(null); const [enr, setEnr] = useState<Record<string, string>>({});
  const load = useCallback(async () => { const [s, l] = await Promise.all([sb.from("pw_sequences").select("*").order("created_at", { ascending: false }), sb.from("pw_lists").select("id,name")]); setSeqs((s.data ?? []) as S[]); setLists(l.data ?? []); }, [sb]);
  useEffect(() => { load(); }, [load]);
  async function create(e: React.FormEvent) {
    e.preventDefault(); if (steps.some((s) => !s.body.trim())) return setMsg({ ok: false, t: "Every step needs a message or instruction." });
    const { data: { user } } = await sb.auth.getUser(); const { error } = await sb.from("pw_sequences").insert({ name, steps, user_id: user!.id });
    if (error) return setMsg({ ok: false, t: error.message }); setName(""); setSteps([{ type: "email", delay: 0, body: "" }]); setMsg({ ok: true, t: "Sequence created." }); load();
  }
  async function status(s: S, v: S["status"]) { await sb.from("pw_sequences").update({ status: v }).eq("id", s.id); load(); }
  async function del(id: string) { if (confirm("Delete sequence?")) { await sb.from("pw_sequences").delete().eq("id", id); load(); } }
  async function enroll(s: S) {
    const listId = enr[s.id]; if (!listId) return setMsg({ ok: false, t: "Choose a list to enroll." });
    const { data: m } = await sb.from("pw_list_members").select("contact_id").eq("list_id", listId); const ids = (m ?? []).map((x) => x.contact_id);
    if (!ids.length) return setMsg({ ok: false, t: "That list has no contacts." });
    const { data: { user } } = await sb.auth.getUser(); let cum = 0; const tasks: object[] = [];
    s.steps.forEach((st, i) => { cum += st.delay; const due = new Date(Date.now() + cum * 864e5).toISOString().slice(0, 10); ids.forEach((cid) => tasks.push({ user_id: user!.id, contact_id: cid, due, title: `[${s.name}] Step ${i + 1} (${st.type}): ${st.body.slice(0, 80)}` })); });
    const { error } = await sb.from("pw_tasks").insert(tasks); if (error) return setMsg({ ok: false, t: error.message });
    await sb.from("pw_contacts").update({ stage: "contacted" }).in("id", ids).eq("stage", "new");
    setMsg({ ok: true, t: `Enrolled ${ids.length} contacts: ${tasks.length} tasks scheduled. Sending is manual until a mailbox is connected.` });
  }
  const upd = (i: number, p: Partial<Step>) => setSteps(steps.map((s, k) => (k === i ? { ...s, ...p } : s)));
  return (<div className="mx-auto max-w-4xl"><h1 className="text-4xl font-semibold">Sequences</h1><p className="mt-1 text-ink2">Multi-step outreach plays. Enrolling a list schedules one task per contact per step.</p>
    {msg && <p role={msg.ok ? "status" : "alert"} className={`mt-4 rounded-lg px-3 py-2 text-sm ${msg.ok ? "bg-[#d8f5e4] text-[#087a3d]" : "bg-[#fde4e3] text-[#a31612]"}`}>{msg.t}</p>}
    <form onSubmit={create} className="card mt-6 space-y-3 p-5"><input className="input" required placeholder="Sequence name" value={name} onChange={(e) => setName(e.target.value)} aria-label="Sequence name" />
      {steps.map((s, i) => (<div key={i} className="grid gap-2 rounded-xl bg-sand p-3 sm:grid-cols-[110px_110px_1fr_auto]"><select className="input" value={s.type} onChange={(e) => upd(i, { type: e.target.value as Step["type"] })} aria-label="Step type"><option>email</option><option>call</option><option>linkedin</option></select>
        <input className="input" type="number" min={0} max={60} value={s.delay} onChange={(e) => upd(i, { delay: Math.max(0, +e.target.value || 0) })} aria-label="Delay in days" title="Days after previous step" />
        <input className="input" placeholder="Message or instruction" value={s.body} onChange={(e) => upd(i, { body: e.target.value })} aria-label="Step body" />
        <button type="button" className="px-2 text-sm font-semibold underline disabled:opacity-40" disabled={steps.length === 1} onClick={() => setSteps(steps.filter((_, k) => k !== i))}>Remove</button></div>))}
      <div className="flex gap-3"><button type="button" className="btn btn-ghost" onClick={() => setSteps([...steps, { type: "email", delay: 2, body: "" }])}>Add step</button><button className="btn btn-yellow">Create sequence</button></div></form>
    <div className="mt-6 space-y-3">{seqs.map((s) => (<div key={s.id} className="card p-5"><div className="flex flex-wrap items-center justify-between gap-2"><h2 className="text-lg font-semibold">{s.name} <span className="ml-2 rounded-full bg-sand px-2 py-0.5 text-xs">{s.status}</span></h2>
      <div className="flex gap-3 text-sm font-semibold"><button className="underline" onClick={() => status(s, s.status === "active" ? "paused" : "active")}>{s.status === "active" ? "Pause" : "Activate"}</button><button className="underline" onClick={() => del(s.id)}>Delete</button></div></div>
      <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm text-ink2">{s.steps.map((st, i) => <li key={i}>{st.type}, +{st.delay}d: {st.body}</li>)}</ol>
      <div className="mt-4 flex gap-2"><select className="input w-auto" value={enr[s.id] ?? ""} onChange={(e) => setEnr({ ...enr, [s.id]: e.target.value })} aria-label="List to enroll"><option value="">Choose list…</option>{lists.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}</select><button className="btn btn-dark" onClick={() => enroll(s)}>Enroll list</button></div></div>))}</div></div>);
}
