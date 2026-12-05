import Link from "next/link";
import { notFound } from "next/navigation";
import { PARTNERS } from "@/content/misc";
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(PARTNERS).map((slug) => ({ slug }));
export default async function P({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const r = PARTNERS[slug]; if (!r) notFound();
  return (<><section className="container-x pb-10 pt-20"><div className="eyebrow">Partners</div><h1 className="mt-3 text-5xl font-semibold md:text-6xl">{r.title}</h1><p className="mt-4 max-w-2xl text-xl text-ink2">{r.lead}</p></section>
    <section className="container-x grid gap-5 pb-10 md:grid-cols-3">{r.perks.map((h) => <div key={h} className="card p-8 text-lg font-semibold">{h}</div>)}</section>
    <section className="container-x"><Link href="/contact" className="btn btn-dark">Talk to us</Link></section></>);
}
