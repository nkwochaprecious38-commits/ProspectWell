"use client";
import { useCallback, useEffect, useMemo, useState } from "react";
import { supabaseBrowser } from "@/lib/supabase/client";
type T = { id: string; title: string; due: string | null; done: boolean };
export default function Tasks() {
  const sb = useMemo(() => supabaseBrowser(), []); const [tasks, setTasks] = useState<T[]>([]); const [title, setTitle] = useState(""); const [due, setDue] = useState(""); const [err, setErr] = useState(""); const [loading, setLoading] = useState(true);
  const load = useCallback(async () => { const { data, error } = await sb.from("pw_tasks").select("id,title,due,done").order("done").order("due", { nullsFirst: false }).limit(500); if (error) setErr(error.message); setTasks(data ?? []); setLoading(false); }, [sb]);
  useEffect(() => { load(); }, [load]);
  async function add(e: React.FormEvent) { e.preventDefault(); const { data: { user } } = await sb.auth.getUser(); const { error } = await sb.from("pw_tasks").insert({ title, due: due || null, user_id: user!.id }); if (error) return setErr(error.message); setTitle(""); setDue(""); load(); }
  async function toggle(t: T) { setTasks((a) => a.map((x) => (x.id === t.id ? { ...x, done: !x.done } : x))); const { error } = await sb.from("pw_tasks").update({ done: !t.done }).eq("id", t.id); if (error) { setErr(error.message); load(); } }
  async function del(id: string) { await sb.from("pw_tasks").delete().eq("id", id); load(); }
  const today = new Date().toISOString().slice(0, 10);
  return (<div className="mx-auto max-w-3xl"><h1 className="text-4xl font-semibold">Tasks</h1>
    <form onSubmit={add} className="mt-6 grid gap-3 sm:grid-cols-[1fr_170px_auto]"><input className="input" required placeholder="New task" value={title} onChange={(e) => setTitle(e.target.value)} aria-label="Task" /><input className="input" type="date" value={due} onChange={(e) => setDue(e.target.value)} aria-label="Due date" /><button className="btn btn-yellow">Add</button></form>
    {err && <p role="alert" className="mt-3 text-sm text-[#a31612]">{err}</p>}
    <div className="card mt-6 divide-y divide-sand2">{loading ? <p className="p-5 text-ink2">Loading…</p> : tasks.length === 0 ? <p className="p-5 text-ink2">Nothing to do. Enrolling a list in a sequence creates tasks here.</p> : tasks.map((t) => (
      <div key={t.id} className="flex items-center gap-3 p-4"><input type="checkbox" checked={t.done} onChange={() => toggle(t)} aria-label={`Mark done: ${t.title}`} className="h-5 w-5" />
        <div className={`flex-1 ${t.done ? "text-ink2 line-through" : ""}`}>{t.title}</div>{t.due && <span className={`text-xs ${!t.done && t.due < today ? "font-bold text-[#a31612]" : "text-ink2"}`}>{t.due}</span>}<button className="text-sm underline" onClick={() => del(t.id)}>Delete</button></div>))}</div></div>);
}
