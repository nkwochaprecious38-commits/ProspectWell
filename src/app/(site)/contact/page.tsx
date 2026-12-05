"use client";
import { useState } from "react";
import { supabaseBrowser } from "@/lib/supabase/client";
export default function Contact() {
  const [f, setF] = useState({ name: "", email: "", message: "" }); const [st, setSt] = useState<"idle" | "busy" | "ok" | "err">("idle"); const [err, setErr] = useState("");
  async function go(e: React.FormEvent) {
    e.preventDefault(); setSt("busy");
    const { error } = await supabaseBrowser().from("pw_contact_requests").insert(f);
    if (error) { setErr(error.message.includes("pw_contact_requests") ? "The database is not set up yet (run supabase/schema.sql)." : error.message); setSt("err"); } else setSt("ok");
  }
  return (<section className="container-x grid gap-12 py-20 lg:grid-cols-2"><div><h1 className="text-5xl font-semibold md:text-6xl">Talk to us</h1><p className="mt-4 max-w-md text-xl text-ink2">Questions about plans, security or a custom rollout? Send a note and we will reply by email.</p></div>
    {st === "ok" ? <div className="card p-8 text-lg">Thanks, your message was received.</div> :
    <form onSubmit={go} className="card space-y-4 p-8"><input className="input" required placeholder="Name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} aria-label="Name" />
      <input className="input" type="email" required placeholder="Work email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} aria-label="Email" />
      <textarea className="input min-h-[140px]" required placeholder="How can we help?" value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} aria-label="Message" />
      {st === "err" && <p role="alert" className="text-sm text-[#a31612]">{err}</p>}<button className="btn btn-dark" disabled={st === "busy"}>{st === "busy" ? "Sending…" : "Send message"}</button></form>}</section>);
}
