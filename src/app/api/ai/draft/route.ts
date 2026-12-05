import { NextResponse } from "next/server";
import { z } from "zod";
import { supabaseServer } from "@/lib/supabase/server";
export const runtime = "nodejs";
const Body = z.object({ contactId: z.string().uuid(), tone: z.enum(["concise", "warm", "direct"]), goal: z.string().min(3).max(300), product: z.string().max(400).optional() });
const Out = z.object({ subject: z.string().min(1).max(200), body: z.string().min(1).max(3000) });

export async function POST(req: Request) {
  const sb = await supabaseServer(); const { data: { user } } = await sb.auth.getUser();
  if (!user) return NextResponse.json({ error: "Not signed in." }, { status: 401 });
  const key = process.env.GEMINI_API_KEY;
  if (!key) return NextResponse.json({ error: "AI is not configured: set GEMINI_API_KEY on the server." }, { status: 503 });
  const p = Body.safeParse(await req.json().catch(() => null)); if (!p.success) return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  const { data: c } = await sb.from("pw_contacts").select("first_name,last_name,title,company,industry,country,notes").eq("id", p.data.contactId).maybeSingle();
  if (!c) return NextResponse.json({ error: "Contact not found." }, { status: 404 });
  const { data: ok, error: se } = await sb.rpc("pw_spend_credits", { p_amount: 1, p_kind: "ai_draft" });
  if (se) return NextResponse.json({ error: "Credits unavailable: " + se.message }, { status: 500 });
  if (!ok) return NextResponse.json({ error: "Not enough credits. Upgrade on the Billing page." }, { status: 402 });

  const prompt = `Write a ${p.data.tone} cold outreach email under 110 words. Use only the facts given; do not invent statistics or claims.
Recipient: ${JSON.stringify(c)}
Sender goal: ${p.data.goal}
${p.data.product ? "Sender product: " + p.data.product : ""}
Return JSON with "subject" and "body". Body should end with a clear, low-pressure call to action and include no placeholders.`;
  const model = process.env.GEMINI_MODEL || "gemini-2.0-flash";
  try {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { responseMimeType: "application/json", responseSchema: { type: "OBJECT", properties: { subject: { type: "STRING" }, body: { type: "STRING" } }, required: ["subject", "body"] } } }),
      signal: AbortSignal.timeout(25000) });
    if (!r.ok) throw new Error(`Gemini ${r.status}`);
    const j = await r.json(); const parsed = Out.parse(JSON.parse(j.candidates?.[0]?.content?.parts?.[0]?.text ?? "{}"));
    return NextResponse.json(parsed);
  } catch (e) {
    // refund is not possible via RLS-safe RPC; log so support can reconcile
    await sb.from("pw_notifications").insert({ user_id: user.id, body: "An AI draft failed after a credit was used. Contact support for a credit adjustment." });
    return NextResponse.json({ error: "The AI provider failed: " + (e instanceof Error ? e.message : "unknown") }, { status: 502 });
  }
}
