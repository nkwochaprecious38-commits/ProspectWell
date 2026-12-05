"use client";
import { useCallback, useEffect, useState } from "react";
import { supabaseBrowser } from "./supabase/client";
import type { Profile } from "./types";

export function useProfile() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const reload = useCallback(async () => {
    const sb = supabaseBrowser(); const { data: { user } } = await sb.auth.getUser(); if (!user) return;
    const { data } = await sb.from("pw_profiles").select("*").eq("id", user.id).maybeSingle();
    if (data) setProfile(data as Profile);
    else { // profile row missing (user pre-dated the trigger): no insert policy, so show defaults
      setProfile({ id: user.id, email: user.email ?? null, full_name: null, company: null, job_title: null, plan: "free", credits_total: 100, credits_used: 0 });
    }
  }, []);
  useEffect(() => { reload(); }, [reload]);
  return { profile, reload };
}
export function Meter({ used, total }: { used: number; total: number }) {
  const pct = Math.min(100, total ? (used / total) * 100 : 0);
  return (<div><div className="h-3 overflow-hidden rounded-full bg-sand2"><div className="h-full rounded-full bg-ink transition-all" style={{ width: pct + "%" }} /></div>
    <p className="mt-1 text-sm text-ink2">{used} of {total} credits used</p></div>);
}
