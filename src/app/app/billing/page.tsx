"use client";
import { Meter, useProfile } from "@/lib/hooks";
import { PLANS } from "@/content/site";
import { PLAN_RANK } from "@/lib/types";
export default function Billing() {
  const { profile, reload } = useProfile();
  if (!profile) return <p role="status" className="text-ink2">Loading…</p>;
  const cur = PLANS.find((p) => p.id === profile.plan)!;
  return (<div className="mx-auto max-w-6xl"><h1 className="text-4xl font-semibold">Billing & usage</h1>
    <div className="card mt-6 grid gap-6 p-6 md:grid-cols-2"><div><p className="text-sm text-ink2">Current plan</p><p className="font-display text-3xl font-semibold">{cur.name}</p><p className="text-ink2">{cur.price} {cur.per}</p></div><Meter used={profile.credits_used} total={profile.credits_total} /></div>
    <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">{PLANS.filter((p) => p.link).map((p) => { const own = p.id === profile.plan, up = PLAN_RANK[p.id] > PLAN_RANK[profile.plan];
      return (<div key={p.id} className={`card flex flex-col p-6 ${own ? "ring-2 ring-ink" : ""}`}><h2 className="text-2xl font-semibold">{p.name}</h2><p className="font-display text-4xl font-semibold">{p.price}<span className="ml-1 text-sm font-normal text-ink2">{p.per}</span></p>
        <ul className="my-4 flex-1 space-y-1 text-sm">{p.features.map((f) => <li key={f}>✓ {f}</li>)}</ul>
        {own ? <span className="btn btn-ghost cursor-default">Current plan</span> : up ? <a className="btn btn-yellow" href={p.link} target="_blank" rel="noopener noreferrer">Upgrade with Selar</a> : <span className="text-sm text-ink2">Contact support to downgrade.</span>}</div>); })}</div>
    <div className="card mt-8 p-6 text-sm text-ink2"><p><b>How activation works:</b> after you pay on Selar, use the same email as this account ({profile.email}). Your plan is activated once the payment is verified; being redirected back from checkout does not unlock anything by itself. Activation normally follows shortly after payment.</p>
      <button className="mt-3 font-semibold underline" onClick={reload}>Refresh my plan status</button></div></div>);
}
