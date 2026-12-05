import Link from "next/link";
import HeroForm from "./HeroForm";
import type { Detail } from "@/content/pages";
export default function DetailPage({ x }: { x: Detail }) {
  return (<>
    <section className="container-x pb-14 pt-16 text-center md:pt-24"><div className="eyebrow reveal">{x.kicker}</div>
      <h1 className="reveal mx-auto mt-4 max-w-4xl text-5xl font-semibold leading-[1.05] md:text-6xl">{x.tagline}</h1>
      <p className="reveal mx-auto mt-6 max-w-2xl text-xl text-ink2">{x.intro}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3"><Link href="/signup" className="btn btn-yellow">Sign up for free</Link><Link href="/contact" className="btn btn-ghost">Request a demo</Link></div></section>
    <section className="container-x"><div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-sand2 md:grid-cols-4">{x.stats.map(([n, l]) => (
      <div key={l} className="bg-paper p-8 text-center"><div className="font-display text-4xl font-semibold">{n}</div><div className="mt-1 text-sm text-ink2">{l}</div></div>))}</div></section>
    <section className="container-x py-20"><h2 className="mb-10 text-4xl font-semibold">What you can do</h2>
      <div className="grid gap-5 md:grid-cols-2">{x.points.map(([h, t], i) => (<div key={h} className="card flex gap-5 p-8 transition hover:-translate-y-1 hover:shadow-xl">
        <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-yellow font-bold">{i + 1}</div><div><h3 className="text-xl font-semibold">{h}</h3><p className="mt-2 text-ink2">{t}</p></div></div>))}</div></section>
    <section className="container-x"><div className="rounded-[28px] bg-ink p-8 text-white md:p-14"><h2 className="text-4xl font-semibold">How it works</h2>
      <ol className="mt-8 grid gap-5 md:grid-cols-3">{x.steps.map((s, i) => (<li key={s} className="rounded-2xl border border-white/15 p-6"><div className="mb-3 font-display text-3xl text-brand-yellow">0{i + 1}</div>{s}</li>))}</ol></div></section>
    <section className="container-x py-20 text-center"><h2 className="mx-auto max-w-2xl text-4xl font-semibold">Start with {x.title}</h2><div className="mt-6 flex justify-center"><HeroForm /></div></section>
  </>);
}
