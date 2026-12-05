"use client";
import { useEffect, useState } from "react";
import { supabaseBrowser } from "@/lib/supabase/client";
import { useProfile } from "@/lib/hooks";
export default function Settings() {
  const { profile, reload } = useProfile(); const [f, setF] = useState({ full_name: "", company: "", job_title: "" }); const [pw, setPw] = useState(""); const [m, setM] = useState<{ ok: boolean; t: string } | null>(null);
  useEffect(() => { if (profile) setF({ full_name: profile.full_name ?? "", company: profile.company ?? "", job_title: profile.job_title ?? "" }); }, [profile]);
  async function save(e: React.FormEvent) { e.preventDefault(); const sb = supabaseBrowser(); const { error } = await sb.from("pw_profiles").update(f).eq("id", profile!.id); setM({ ok: !error, t: error ? error.message : "Profile saved." }); reload(); }
  async function chPw(e: React.FormEvent) { e.preventDefault(); if (pw.length < 8) return setM({ ok: false, t: "Password must be at least 8 characters." }); const { error } = await supabaseBrowser().auth.updateUser({ password: pw }); setM({ ok: !error, t: error ? error.message : "Password updated." }); setPw(""); }
  return (<div className="mx-auto max-w-xl"><h1 className="text-4xl font-semibold">Settings</h1>
    {m && <p role={m.ok ? "status" : "alert"} className={`mt-4 rounded-lg px-3 py-2 text-sm ${m.ok ? "bg-[#d8f5e4] text-[#087a3d]" : "bg-[#fde4e3] text-[#a31612]"}`}>{m.t}</p>}
    <form onSubmit={save} className="card mt-6 space-y-3 p-6"><h2 className="text-xl font-semibold">Profile</h2><input className="input bg-sand" disabled value={profile?.email ?? ""} aria-label="Email" />
      {(["full_name", "company", "job_title"] as const).map((k) => <input key={k} className="input" placeholder={k.replace("_", " ")} value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} aria-label={k} />)}<button className="btn btn-dark">Save</button></form>
    <form onSubmit={chPw} className="card mt-6 space-y-3 p-6"><h2 className="text-xl font-semibold">Change password</h2><input className="input" type="password" minLength={8} placeholder="New password" value={pw} onChange={(e) => setPw(e.target.value)} autoComplete="new-password" aria-label="New password" /><button className="btn btn-dark">Update password</button></form></div>);
}
