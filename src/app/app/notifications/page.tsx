"use client";
import { useEffect, useState } from "react";
import { supabaseBrowser } from "@/lib/supabase/client";
export default function N() {
  const [rows, setRows] = useState<{ id: string; body: string; read: boolean; created_at: string }[]>([]);
  useEffect(() => { const sb = supabaseBrowser(); sb.from("pw_notifications").select("*").order("created_at", { ascending: false }).limit(50).then(({ data }) => { setRows(data ?? []); sb.from("pw_notifications").update({ read: true }).eq("read", false).then(() => {}); }); }, []);
  return (<div className="mx-auto max-w-2xl"><h1 className="text-4xl font-semibold">Notifications</h1><div className="card mt-6 divide-y divide-sand2">{rows.length === 0 ? <p className="p-5 text-ink2">You are all caught up.</p> : rows.map((r) => <div key={r.id} className="p-4"><p className={r.read ? "text-ink2" : "font-semibold"}>{r.body}</p><p className="text-xs text-ink2">{new Date(r.created_at).toLocaleString()}</p></div>)}</div></div>);
}
