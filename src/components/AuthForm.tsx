"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { supabaseBrowser } from "@/lib/supabase/client";

type Mode = "login" | "signup" | "forgot" | "reset";
const T: Record<Mode, { h: string; cta: string }> = {
  login: { h: "Welcome back", cta: "Log in" }, signup: { h: "Create your free account", cta: "Sign up for free" },
  forgot: { h: "Reset your password", cta: "Send reset link" }, reset: { h: "Choose a new password", cta: "Update password" },
};
export default function AuthForm({ mode }: { mode: Mode }) {
  const router = useRouter(); const sp = useSearchParams();
  const [email, setEmail] = useState(sp.get("email") ?? ""); const [password, setPassword] = useState(""); const [name, setName] = useState("");
  const [busy, setBusy] = useState(false); const [err, setErr] = useState(""); const [msg, setMsg] = useState("");
  const next = sp.get("next")?.startsWith("/app") ? sp.get("next")! : sp.get("plan") ? "/app/billing" : "/app";

  async function submit(e: React.FormEvent) {
    e.preventDefault(); setErr(""); setMsg(""); setBusy(true);
    const sb = supabaseBrowser();
    try {
      if (mode === "signup") {
        if (password.length < 8) throw new Error("Password must be at least 8 characters.");
        const { data, error } = await sb.auth.signUp({ email, password, options: { data: { full_name: name }, emailRedirectTo: `${location.origin}/auth/callback?next=${encodeURIComponent(next)}` } });
        if (error) throw error;
        if (data.user && data.user.identities?.length === 0) throw new Error("An account with this email already exists. Try logging in.");
        if (data.session) { router.replace(next); router.refresh(); } else setMsg("Check your inbox to confirm your email, then log in.");
      } else if (mode === "login") {
        const { error } = await sb.auth.signInWithPassword({ email, password });
        if (error) throw error;
        router.replace(next); router.refresh();
      } else if (mode === "forgot") {
        const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: `${location.origin}/auth/callback?next=/reset-password` });
        if (error) throw error;
        setMsg("If an account exists for that email, a reset link is on its way.");
      } else {
        if (password.length < 8) throw new Error("Password must be at least 8 characters.");
        const { error } = await sb.auth.updateUser({ password });
        if (error) throw error;
        router.replace("/app"); router.refresh();
      }
    } catch (x) { setErr(x instanceof Error ? x.message : "Something went wrong."); } finally { setBusy(false); }
  }
  return (
    <div><h1 className="text-4xl font-semibold">{T[mode].h}</h1>
      <form onSubmit={submit} className="mt-8 space-y-4" noValidate={false}>
        {mode === "signup" && <div><label className="mb-1 block text-sm font-medium" htmlFor="name">Full name</label><input id="name" className="input" required value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" /></div>}
        {mode !== "reset" && <div><label className="mb-1 block text-sm font-medium" htmlFor="email">Work email</label><input id="email" className="input" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" /></div>}
        {mode !== "forgot" && <div><label className="mb-1 block text-sm font-medium" htmlFor="pw">{mode === "reset" ? "New password" : "Password"}</label><input id="pw" className="input" type="password" required minLength={mode === "login" ? undefined : 8} value={password} onChange={(e) => setPassword(e.target.value)} autoComplete={mode === "login" ? "current-password" : "new-password"} /></div>}
        {err && <p role="alert" className="rounded-lg bg-[#fde4e3] px-3 py-2 text-sm text-[#a31612]">{err}</p>}
        {msg && <p role="status" className="rounded-lg bg-[#d8f5e4] px-3 py-2 text-sm text-[#087a3d]">{msg}</p>}
        <button className="btn btn-yellow w-full" disabled={busy}>{busy ? "Please wait…" : T[mode].cta}</button>
      </form>
      <div className="mt-6 space-y-2 text-sm text-ink2">
        {mode === "login" && <><p><Link className="font-semibold underline" href="/forgot-password">Forgot password?</Link></p><p>New here? <Link className="font-semibold underline" href="/signup">Create an account</Link></p></>}
        {mode === "signup" && <p>Already have an account? <Link className="font-semibold underline" href="/login">Log in</Link></p>}
        {mode === "forgot" && <p><Link className="font-semibold underline" href="/login">Back to log in</Link></p>}
      </div>
    </div>
  );
}
