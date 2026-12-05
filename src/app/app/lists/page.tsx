"use client";
import { useCallback, useEffect, useMemo, useState } from "react";
import { supabaseBrowser } from "@/lib/supabase/client";
type L = { id: string; name: string; pw_list_members: { contact_id: string }[] };
export default function Lists() {
  const sb = useMemo(() => supabaseBrowser(), []); const [lists, setLists] = useState<L[]>([]); const [name, setName] = useState(""); const [err, setErr] = useState(""); const [open, setOpen] = useState<string | null>(null);
  const [members, setMembers] = useState<{ id: string; first_name: string; last_name: string | null; company: string | null; email: string | null }[]>([]);
  const load = useCallback(async () => { const { data, error } = await sb.from("pw_lists").select("id,name,pw_list_members(contact_id)").order("created_at", { ascending: false }); if (error) setErr(error.message); setLists((data ?? []) as L[]); }, [sb]);
  useEffect(() => { load(); }, [load]);
  async function add(e: React.FormEvent) { e.preventDefault(); const { data: { user } } = await sb.auth.getUser(); const { error } = await sb.from("pw_lists").insert({ name, user_id: user!.id }); if (error) return setErr(error.message); setName(""); setErr(""); load(); }
  async function del(id: string) { if (!confirm("Delete this list? Contacts are kept.")) return; await sb.from("pw_lists").delete().eq("id", id); setOpen(null); load(); }
  async function show(l: L) {
    if (open === l.id) return setOpen(null); setOpen(l.id); const ids = l.pw_list_members.map((m) => m.contact_id);
    if (!ids.length) return setMembers([]); const { data } = await sb.from("pw_contacts").select("id,first_name,last_name,company,email").in("id", ids); setMembers(data ?? []);
  }
  return (<div className="mx-auto max-w-4xl"><h1 className="text-4xl font-semibold">Lists</h1><p className="mt-1 text-ink2">Group prospects, then enroll a list into a sequence. Add contacts from the Prospects page.</p>
    <form onSubmit={add} className="mt-6 flex gap-3"><input className="input" required placeholder="New list name" value={name} onChange={(e) => setName(e.target.value)} aria-label="List name" /><button className="btn btn-yellow">Create</button></form>
    {err && <p role="alert" className="mt-3 text-sm text-[#a31612]">{err}</p>}
    <div className="mt-6 space-y-3">{lists.length === 0 && <p className="text-ink2">No lists yet.</p>}{lists.map((l) => (<div key={l.id} className="card p-5">
      <div className="flex items-center justify-between gap-3"><div><h2 className="text-lg font-semibold">{l.name}</h2><p className="text-sm text-ink2">{l.pw_list_members.length} contacts</p></div>
        <div className="flex gap-3 text-sm font-semibold"><button className="underline" onClick={() => show(l)}>{open === l.id ? "Hide" : "View"}</button><button className="underline" onClick={() => del(l.id)}>Delete</button></div></div>
      {open === l.id && <ul className="mt-4 divide-y divide-sand2 text-sm">{members.length === 0 ? <li className="py-2 text-ink2">Empty.</li> : members.map((m) => <li key={m.id} className="py-2">{m.first_name} {m.last_name} · {m.company} · {m.email}</li>)}</ul>}</div>))}</div></div>);
}
