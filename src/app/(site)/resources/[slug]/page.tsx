import Link from "next/link";
import { notFound } from "next/navigation";
import { RESOURCES } from "@/content/misc";
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(RESOURCES).map((slug) => ({ slug }));
export default async function R({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const r = RESOURCES[slug]; if (!r) notFound();
  return (<><section className="container-x pb-10 pt-20"><div className="eyebrow">Resources</div><h1 className="mt-3 text-5xl font-semibold md:text-6xl">{r.title}</h1><p className="mt-4 max-w-2xl text-xl text-ink2">{r.lead}</p></section>
    <section className="container-x grid gap-5 pb-10 md:grid-cols-2">{r.items.map(([h, t]) => <div key={h} className="card p-8"><h2 className="text-xl font-semibold">{h}</h2><p className="mt-2 text-ink2">{t}</p></div>)}</section>
    <section className="container-x"><Link href="/signup" className="btn btn-yellow">Sign up for free</Link></section></>);
}
