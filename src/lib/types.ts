export type Profile = { id: string; email: string | null; full_name: string | null; company: string | null; job_title: string | null; plan: "free" | "basic" | "professional" | "organization"; credits_total: number; credits_used: number };
export type Contact = { id: string; first_name: string; last_name: string | null; email: string | null; phone: string | null; title: string | null; company: string | null; industry: string | null; country: string | null; linkedin: string | null; stage: Stage; score: number; notes: string | null; created_at: string };
export const STAGES = ["new", "contacted", "replied", "meeting", "won", "lost"] as const;
export type Stage = (typeof STAGES)[number];
export type Step = { type: "email" | "call" | "linkedin"; delay: number; body: string };
export const PLAN_RANK = { free: 0, basic: 1, professional: 2, organization: 3 } as const;

/** Deterministic lead score 0-100: seniority + data completeness. */
export function scoreContact(c: Partial<Contact>): number {
  const t = (c.title ?? "").toLowerCase(); let s = 10;
  if (/\b(ceo|cto|cfo|coo|cmo|founder|owner|president|chief)\b/.test(t)) s += 40;
  else if (/\b(vp|vice president|head|director)\b/.test(t)) s += 30;
  else if (/\b(manager|lead)\b/.test(t)) s += 18;
  else if (t) s += 8;
  if (c.email) s += 20; if (c.phone) s += 10; if (c.company) s += 10; if (c.linkedin) s += 5; if (c.industry) s += 5;
  return Math.min(100, s);
}
