import { NextResponse } from "next/server";
import { promises as dns } from "node:dns";
import { z } from "zod";
import { supabaseServer } from "@/lib/supabase/server";
export const runtime = "nodejs";
const Body = z.object({ contactId: z.string().uuid() });
const SYNTAX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(req: Request) {
  const sb = await supabaseServer(); const { data: { user } } = await sb.auth.getUser();
  if (!user) return NextResponse.json({ error: "Not signed in." }, { status: 401 });
  const p = Body.safeParse(await req.json().catch(() => null)); if (!p.success) return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  const { data: c } = await sb.from("pw_contacts").select("email").eq("id", p.data.contactId).maybeSingle();
  if (!c?.email) return NextResponse.json({ error: "Contact not found or has no email." }, { status: 404 });
  if (!SYNTAX.test(c.email)) return NextResponse.json({ status: "invalid syntax" });
  const { data: ok, error } = await sb.rpc("pw_spend_credits", { p_amount: 1, p_kind: "email_verify" });
  if (error) return NextResponse.json({ error: "Credits unavailable: " + error.message }, { status: 500 });
  if (!ok) return NextResponse.json({ error: "Not enough credits. Upgrade on the Billing page." }, { status: 402 });
  const domain = c.email.split("@")[1];
  let status = "undeliverable (no mail server)";
  try { const mx = await dns.resolveMx(domain); if (mx.length) status = "deliverable domain (MX found)"; } catch { /* no MX */ }
  return NextResponse.json({ status });
}
