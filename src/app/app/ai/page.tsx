"use client";
import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { supabaseBrowser } from "@/lib/supabase/client";
function Inner() {
  const sb = useMemo(() => supabaseBrowser(), []); const sp = useSearchParams();
  const [cs, setCs] = useState<{ id: string; first_name: string; last_name: string | null; company: string | null }[]>([]);
  const [id, setId] = useState(sp.get("contact") ?? ""); const [tone, setTone] = useState("concise"); const [goal, setGoal] = useState(""); const [product, setProduct] = useState("");
  const [busy, setBusy] = useState(false); const [err, setErr] = useState(""); const [out, setOut] = useState<{ subject: string; body: string } | null>(null); const [copied, setCopied] = useState(false);
  useEffect(() => { sb.from("pw_contacts").select("id,first_name,last_name,company").order("first_name").limit(1000).then(({ data }) => setCs(data ?? [])); }, [sb]);
  async function go(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setErr(""); setOut(null);
    const r = await fetch("/api/ai/draft", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ contactId: id, tone, goal, product: product || undefined }) });
    const j = await r.json().catch(() => ({ error: "Unexpected response." })); setBusy(false); if (!r.ok) setErr(j.error); else setOut(j);
  }
  return (<div className="mx-auto max-w-3xl"><h1 className="text-4xl font-semibold">AI Assistant</h1><p className="mt-1 text-ink2">Drafts a personalised email from the selected contact&apos;s real record. Each draft uses 1 credit.</p>
    <form onSubmit={go} className="card mt-6 space-y-3 p-5">
      <select className="input" required value={id} onChange={(e) => setId(e.target.value)} aria-label="Contact"><option value="">Select a contact…</option>{cs.map((c) => <option key={c.id} value={c.id}>{c.first_name} {c.last_name} {c.company ? `· ${c.company}` : ""}</option>)}</select>
      <select className="input" value={tone} onChange={(e) => setTone(e.target.value)} aria-label="Tone"><option value="concise">Concise</option><option value="warm">Warm</option><option value="direct">Direct</option></select>
      <input className="input" required minLength={3} maxLength={300} placeholder="Goal (e.g. book a 15-minute intro call)" value={goal} onChange={(e) => setGoal(e.target.value)} aria-label="Goal" />
      <input className="input" maxLength={400} placeholder="What you sell (optional)" value={product} onChange={(e) => setProduct(e.target.value)} aria-label="Product" />
      <button className="btn btn-yellow" disabled={busy}>{busy ? "Drafting…" : "Generate draft"}</button></form>
    {err && <p role="alert" className="mt-4 rounded-lg bg-[#fde4e3] px-3 py-2 text-sm text-[#a31612]">{err}</p>}
    {out && <div className="card mt-6 p-6"><p className="text-sm text-ink2">Subject</p><p className="font-semibold">{out.subject}</p><p className="mt-4 whitespace-pre-wrap">{out.body}</p>
      <button className="btn btn-ghost mt-5" onClick={() => { navigator.clipboard.writeText(`Subject: ${out.subject}\n\n${out.body}`); setCopied(true); }}>{copied ? "Copied" : "Copy"}</button></div>}</div>);
}
export default function AI() { return <Suspense><Inner /></Suspense>; }
