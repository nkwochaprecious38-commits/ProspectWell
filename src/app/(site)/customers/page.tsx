import Link from "next/link";
export const metadata = { title: "Customers" };
export default function C() {
  return (<><section className="container-x pb-10 pt-20"><h1 className="text-5xl font-semibold md:text-6xl">Customer stories</h1>
    <p className="mt-4 max-w-2xl text-xl text-ink2">ProspectWell is new, and we only publish stories from real customers with their permission. Until then, here are the playbooks teams use to get started.</p></section>
    <section className="container-x grid gap-5 md:grid-cols-3">{[["Founder-led outbound", "/solutions/small-business"], ["Inbound speed-to-lead", "/solutions/inbound"], ["Enterprise rollout", "/solutions/enterprise"]].map(([h, l]) => (
      <Link key={h} href={l} className="card p-8 transition hover:-translate-y-1 hover:shadow-xl"><h2 className="text-2xl font-semibold">{h}</h2><p className="mt-2 text-ink2">Read the playbook →</p></Link>))}</section></>);
}
