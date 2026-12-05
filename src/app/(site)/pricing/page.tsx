import Link from "next/link";
import { PLANS, FAQ } from "@/content/site";
export const metadata = { title: "Pricing" };
const rows: [string, string[]][] = [
  ["Monthly credits", ["100", "1,000", "5,000", "15,000"]], ["Contact search", ["Limited", "Full", "Full", "Full"]], ["Email sequences", ["1", "Unlimited", "Unlimited", "Unlimited"]],
  ["CSV import / export", ["—", "✓", "✓", "✓"]], ["AI assistant", ["—", "Metered", "✓", "✓"]], ["Analytics dashboard", ["—", "—", "✓", "✓"]], ["Per-user credit caps", ["—", "—", "—", "✓"]], ["Priority support", ["—", "—", "—", "✓"]],
];
export default function Pricing() {
  return (<>
    <section className="container-x pt-20 text-center"><h1 className="text-5xl font-semibold md:text-6xl">Compare plans</h1><p className="mx-auto mt-4 max-w-xl text-xl text-ink2">Simple per-user pricing. Start free, upgrade when your outbound grows.</p></section>
    <section className="container-x grid gap-5 py-14 md:grid-cols-2 xl:grid-cols-4">{PLANS.map((p) => (
      <div key={p.id} className={`card relative flex flex-col p-8 ${p.pop ? "ring-2 ring-ink" : ""}`}>
        {p.pop && <span className="absolute -top-3 left-8 rounded-full bg-brand-yellow px-3 py-1 text-xs font-bold">Most popular</span>}
        <h2 className="text-2xl font-semibold">{p.name}</h2><p className="mt-1 min-h-[48px] text-[15px] text-ink2">{p.blurb}</p>
        <div className="mt-4"><span className="font-display text-5xl font-semibold">{p.price}</span><span className="ml-1 text-sm text-ink2">{p.per}</span></div>
        <Link href={p.id === "free" ? "/signup" : `/signup?plan=${p.id}`} className={`btn mt-6 ${p.pop ? "btn-yellow" : "btn-dark"}`}>{p.id === "free" ? "Get started" : "Choose " + p.name}</Link>
        <ul className="mt-6 space-y-3 text-[15px]">{p.features.map((f) => <li key={f} className="flex gap-2"><span className="font-bold text-[#00b95c]">✓</span>{f}</li>)}</ul></div>))}</section>
    <section className="container-x"><h2 className="mb-6 text-3xl font-semibold">Plan comparison</h2>
      <div className="card overflow-x-auto"><table className="w-full min-w-[640px] text-left text-[15px]"><thead><tr className="border-b border-sand2"><th className="p-4" />{PLANS.map((p) => <th key={p.id} className="p-4 font-semibold">{p.name}</th>)}</tr></thead>
        <tbody>{rows.map(([k, v]) => <tr key={k} className="border-b border-sand2 last:border-0"><td className="p-4 font-medium">{k}</td>{v.map((c, i) => <td key={i} className="p-4 text-ink2">{c}</td>)}</tr>)}</tbody></table></div></section>
    <section className="container-x py-20"><h2 className="mb-8 text-4xl font-semibold">Frequently asked questions</h2>
      <div className="divide-y divide-sand2 rounded-3xl border border-sand2 bg-paper">{FAQ.map(([q, a]) => (
        <details key={q} className="group p-6"><summary className="flex cursor-pointer list-none items-center justify-between text-lg font-semibold">{q}<span className="text-2xl transition group-open:rotate-45">+</span></summary><p className="mt-3 max-w-3xl text-ink2">{a}</p></details>))}</div></section>
  </>);
}
