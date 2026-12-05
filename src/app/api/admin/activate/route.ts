import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
export const runtime = "nodejs";
const CREDITS = { free: 100, basic: 1000, professional: 5000, organization: 15000 } as const;
const Body = z.object({ email: z.string().email(), plan: z.enum(["free", "basic", "professional", "organization"]) });

/** Trusted administrative activation: call after you verify the Selar payment. Needs ADMIN_ACTIVATION_SECRET + SUPABASE_SERVICE_ROLE_KEY. */
export async function POST(req: Request) {
  const secret = process.env.ADMIN_ACTIVATION_SECRET; const svc = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!secret || !svc) return NextResponse.json({ error: "Activation is not configured on the server." }, { status: 503 });
  if (req.headers.get("authorization") !== `Bearer ${secret}`) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  const p = Body.safeParse(await req.json().catch(() => null)); if (!p.success) return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  const admin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, svc, { auth: { persistSession: false } });
  const { data: prof } = await admin.from("pw_profiles").select("id").ilike("email", p.data.email).maybeSingle();
  if (!prof) return NextResponse.json({ error: "No user with that email." }, { status: 404 });
  const { error } = await admin.from("pw_profiles").update({ plan: p.data.plan, credits_total: CREDITS[p.data.plan], credits_used: 0 }).eq("id", prof.id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  await admin.from("pw_notifications").insert({ user_id: prof.id, body: `Your ${p.data.plan} plan is now active.` });
  return NextResponse.json({ ok: true });
}
