import { notFound } from "next/navigation";
import { LEGAL } from "@/content/misc";
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(LEGAL).map((slug) => ({ slug }));
export default async function L({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const r = LEGAL[slug]; if (!r) notFound();
  return (<section className="container-x max-w-3xl py-20"><h1 className="text-5xl font-semibold">{r.title}</h1>{r.body.map((p, i) => <p key={i} id={i === 3 ? "do-not-sell" : undefined} className="mt-5 text-lg text-ink2">{p}</p>)}</section>);
}
