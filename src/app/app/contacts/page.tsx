"use client";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { supabaseBrowser } from "@/lib/supabase/client";
import { csvToContacts } from "@/lib/csv";
import { STAGES, scoreContact, type Contact, type Stage } from "@/lib/types";

const blank = { first_name: "", last_name: "", email: "", phone: "", title: "", company: "", industry: "", country: "" };
export default function Contacts() {
  const sb = useMemo(() => supabaseBrowser(), []);
  const [rows, setRows] = useState<Contact[]>([]); const [lists, setLists] = useState<{ id: string; name: string }[]>([]);
  const [loading, setLoading] = useState(true); const [q, setQ] = useState(""); const [stage, setStage] = useState(""); const [sel, setSel] = useState<Set<string>>(new Set());
  const [form, setForm] = useState(blank); const [showForm, setShowForm] = useState(false); const [msg, setMsg] = useState<{ t: "ok" | "err"; m: string } | null>(null); const [busy, setBusy] = useState("");

  const load = useCallback(async () => {
    const [c, l] = await Promise.all([sb.from("pw_contacts").select("*").order("created_at", { ascending: false }).limit(1000), sb.from("pw_lists").select("id,name").order("name")]);
    if (c.error) setMsg({ t: "err", m: c.error.message }); setRows((c.data ?? []) as Contact[]); setLists(l.data ?? []); setLoading(false);
  }, [sb]);
  useEffect(() => { load(); }, [load]);

  const shown = rows.filter((r) => (!stage || r.stage === stage) && (!q || [r.first_name, r.last_name, r.email, r.company, r.title, r.industry].join(" ").toLowerCase().includes(q.toLowerCase())));
  const flash = (t: "ok" | "err", m: string) => setMsg({ t, m });

  async function add(e: React.FormEvent) {
    e.preventDefault(); setBusy("add"); const { data: { user } } = await sb.auth.getUser();
    const rec = { ...form, user_id: user!.id, score: scoreContact(form) };
    const { error } = await sb.from("pw_contacts").insert(Object.fromEntries(Object.entries(rec).map(([k, v]) => [k, v === "" ? null : v])));
    setBusy(""); if (error) return flash("err", error.message); setForm(blank); setShowForm(false); flash("ok", "Contact added."); load();
  }
  async function importCsv(f: File) {
    setBusy("csv"); const { rows: parsed, skipped } = csvToContacts(await f.text());
    if (!parsed.length) { setBusy(""); return flash("err", "No valid rows found. Include a header row with at least a first_name column."); }
    const { data: { user } } = await sb.auth.getUser();
    const { error } = await sb.from("pw_contacts").insert(parsed.map((r) => ({ ...r, user_id: user!.id, score: scoreContact(r) })));
    setBusy(""); if (error) return flash("err", error.message); flash("ok", `Imported ${parsed.length} contacts${skipped ? `, skipped ${skipped} without a first name` : ""}.`); load();
  }
  async function setStageOf(id: string, s: Stage) { const { error } = await sb.from("pw_contacts").update({ stage: s }).eq("id", id); if (error) flash("err", error.message); else setRows((r) => r.map((x) => (x.id === id ? { ...x, stage: s } : x))); }
  async function del() {
    if (!sel.size || !confirm(`Delete ${sel.size} contact(s)? This cannot be undone.`)) return;
    const { error } = await sb.from("pw_contacts").delete().in("id", [...sel]); if (error) return flash("err", error.message); setSel(new Set()); flash("ok", "Deleted."); load();
  }
  async function toList(listId: string) {
    if (!listId || !sel.size) return; const { error } = await sb.from("pw_list_members").upsert([...sel].map((c) => ({ list_id: listId, contact_id: c })), { ignoreDuplicates: true });
    if (error) flash("err", error.message); else flash("ok", `Added ${sel.size} to list.`);
  }
  async function verify(c: Contact) {
    if (!c.email) return flash("err", "This contact has no email."); setBusy(c.id);
    const r = await fetch("/api/verify-email", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ contactId: c.id }) });
    const j = await r.json(); setBusy(""); flash(r.ok ? "ok" : "err", r.ok ? `${c.email}: ${j.status} (1 credit used)` : j.error);
  }
  const toggle = (id: string) => setSel((s) => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n; });

  return (<div className="mx-auto max-w-7xl">
    <div className="flex flex-wrap items-center justify-between gap-3"><h1 className="text-4xl font-semibold">Prospects</h1>
      <div className="flex gap-2"><label className="btn btn-ghost cursor-pointer">{busy === "csv" ? "Importing…" : "Import CSV"}<input type="file" accept=".csv,text/csv" hidden onChange={(e) => e.target.files?.[0] && importCsv(e.target.files[0])} /></label>
        <button className="btn btn-yellow" onClick={() => setShowForm(!showForm)}>{showForm ? "Close" : "Add contact"}</button></div></div>
    {msg && <p role={msg.t === "err" ? "alert" : "status"} className={`mt-4 rounded-lg px-3 py-2 text-sm ${msg.t === "err" ? "bg-[#fde4e3] text-[#a31612]" : "bg-[#d8f5e4] text-[#087a3d]"}`}>{msg.m}</p>}
    {showForm && <form onSubmit={add} className="card mt-5 grid gap-3 p-5 sm:grid-cols-2 lg:grid-cols-4">{(Object.keys(blank) as (keyof typeof blank)[]).map((k) => (
      <input key={k} className="input" required={k === "first_name"} type={k === "email" ? "email" : "text"} placeholder={k.replace("_", " ")} value={form[k]} onChange={(e) => setForm({ ...form, [k]: e.target.value })} aria-label={k} />))}
      <button className="btn btn-dark sm:col-span-2 lg:col-span-4" disabled={busy === "add"}>Save contact</button></form>}
    <div className="mt-5 flex flex-wrap items-center gap-3"><input className="input max-w-xs" placeholder="Search name, company, title…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search" />
      <select className="input w-auto" value={stage} onChange={(e) => setStage(e.target.value)} aria-label="Stage"><option value="">All stages</option>{STAGES.map((s) => <option key={s} value={s}>{s}</option>)}</select>
      {sel.size > 0 && <><span className="text-sm text-ink2">{sel.size} selected</span><select className="input w-auto" defaultValue="" onChange={(e) => { toList(e.target.value); e.target.value = ""; }} aria-label="Add to list"><option value="">Add to list…</option>{lists.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}</select>
        <button className="btn btn-ghost" onClick={del}>Delete</button></>}</div>
    <div className="card mt-4 overflow-x-auto">{loading ? <p className="p-6 text-ink2" role="status">Loading…</p> : shown.length === 0 ? <p className="p-8 text-ink2">{rows.length ? "No contacts match your filters." : "No contacts yet. Add one, or import a CSV with columns like first_name, last_name, email, title, company."}</p> :
      <table className="w-full min-w-[820px] text-left text-sm"><thead><tr className="border-b border-sand2 text-ink2"><th className="p-3"><input type="checkbox" aria-label="Select all" checked={sel.size === shown.length} onChange={(e) => setSel(e.target.checked ? new Set(shown.map((r) => r.id)) : new Set())} /></th><th className="p-3">Name</th><th className="p-3">Company</th><th className="p-3">Contact</th><th className="p-3">Score</th><th className="p-3">Stage</th><th className="p-3" /></tr></thead>
        <tbody>{shown.map((r) => (<tr key={r.id} className="border-b border-sand2 last:border-0">
          <td className="p-3"><input type="checkbox" aria-label={`Select ${r.first_name}`} checked={sel.has(r.id)} onChange={() => toggle(r.id)} /></td>
          <td className="p-3"><div className="font-semibold">{r.first_name} {r.last_name}</div><div className="text-ink2">{r.title}</div></td><td className="p-3">{r.company}<div className="text-ink2">{r.industry}</div></td>
          <td className="p-3">{r.email}<div className="text-ink2">{r.phone}</div></td><td className="p-3"><span className="rounded-md bg-ink px-2 py-0.5 font-bold text-white">{r.score}</span></td>
          <td className="p-3"><select className="rounded-lg border border-line bg-white px-2 py-1" value={r.stage} onChange={(e) => setStageOf(r.id, e.target.value as Stage)} aria-label="Stage">{STAGES.map((s) => <option key={s}>{s}</option>)}</select></td>
          <td className="space-x-3 whitespace-nowrap p-3"><button className="font-semibold underline disabled:opacity-50" disabled={busy === r.id} onClick={() => verify(r)}>{busy === r.id ? "…" : "Verify"}</button><Link className="font-semibold underline" href={`/app/ai?contact=${r.id}`}>Draft</Link></td></tr>))}</tbody></table>}</div>
  </div>);
}
