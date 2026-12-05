import Link from "next/link";
import HeroForm from "@/components/HeroForm";
import Tabs from "@/components/Tabs";
import HeroVisual from "@/components/HeroVisual";

const Feat = ({ eyebrow, title, text, link, items, flip, tone }: { eyebrow: string; title: string; text: string; link: string; items: [string, string][]; flip?: boolean; tone: string }) => (
  <section className="container-x py-12"><div className={`card grid items-center gap-10 p-8 md:grid-cols-2 md:p-14 ${tone}`}>
    <div className={flip ? "md:order-2" : ""}>
      <div className="eyebrow">{eyebrow}</div><h2 className="mt-3 text-4xl font-semibold leading-tight md:text-5xl">{title}</h2>
      <p className="mt-4 text-lg text-ink2">{text}</p>
      <Link href={link} className="btn btn-dark mt-7">Explore the {eyebrow.toLowerCase()}</Link>
    </div>
    <div className="grid gap-3">{items.map(([h, t]) => (
      <div key={h} className="rounded-2xl border border-sand2 bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-lg"><div className="font-semibold">{h}</div><div className="text-[15px] text-ink2">{t}</div></div>))}</div>
  </div></section>
);

export default function Home() {
  return (<>
    <section className="container-x grid items-center gap-12 pb-16 pt-14 lg:grid-cols-[1fr_1.1fr] lg:pt-20">
      <div className="reveal">
        <h1 className="text-5xl font-semibold leading-[1.02] md:text-7xl">Grow revenue with one connected GTM system</h1>
        <p className="mt-6 max-w-[540px] text-xl text-ink2">Spend more time selling and less time managing tools, with a workspace that finds contacts, drafts outreach and tracks every deal.</p>
        <div className="mt-8"><HeroForm /></div>
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-ink2"><span>✓ No credit card required</span><Link href="/contact" className="font-semibold underline">Request a demo</Link></div>
        <p className="mt-3 text-xs text-ink2">By signing up, you agree to our <Link href="/legal/terms" className="underline">Terms</Link> and <Link href="/legal/privacy" className="underline">Privacy Policy</Link>.</p>
      </div>
      <HeroVisual />
    </section>

    <section className="border-y border-sand2 bg-paper py-6" aria-label="Who ProspectWell is built for">
      <div className="container-x"><p className="mb-4 text-center text-sm font-medium text-ink2">Built for modern revenue teams</p>
        <div className="overflow-hidden"><div className="marquee flex w-max gap-4">
          {[...Array(2)].flatMap((_, k) => ["SaaS startups", "Agencies", "Recruiting firms", "Fintech", "Consultancies", "Marketplaces", "Cybersecurity", "HR tech", "Logistics", "Education"].map((t) => (
            <span key={t + k} className="rounded-full border border-line bg-white px-5 py-2 text-[15px] font-medium">{t}</span>)))}
        </div></div></div>
    </section>

    <section className="container-x pt-24 text-center"><h2 className="mx-auto max-w-3xl text-5xl font-semibold">Run your go-to-market, your way</h2>
      <p className="mx-auto mt-4 max-w-2xl text-lg text-ink2">Run your motion inside ProspectWell, or plug it into the tools you already use. Either way your data stays connected and your team stays in sync.</p></section>
    <Feat eyebrow="Execution layer" tone="" title="Launch outreach where your team works" text="Prospect, send and call from Workspace, or reach the same data from your CRM, browser and AI chat."
      link="/product/workspace" items={[["Workspace", "for prospecting, sequences and daily tasks"], ["ProspectWell Anywhere", "work from your CRM, inbox, browser and more"], ["200+ integrations", "to connect the tools you already use"]]} />
    <Feat eyebrow="Intelligence layer" flip tone="" title="Give every team the same source of truth" text="Turn fragmented records into a complete view of every prospect and account so people and agents share one picture."
      link="/product/profile" items={[["ProspectWell Profile", "a unified view of each contact and account"], ["First-party data", "from your CRM, product usage and call notes"], ["Buying signals", "job changes, hiring, funding and site visits"]]} />
    <Feat eyebrow="Intelligence layer" tone="" title="Let AI handle the busywork" text="Research accounts, build lists, draft outreach and queue follow-ups, with a prompt from you at every key decision."
      link="/product/profile" items={[["Context center", "teach the assistant your ICP and product"], ["Automatic prospecting", "from goal to booked meeting"], ["Memory", "that sharpens as you use it"]]} />
    <Feat eyebrow="Data layer" flip tone="" title="Build on data you can trust" text="Give every rep and workflow reliable records that stay fresh, complete and ready to act on."
      link="/product/data" items={[["240M+ contacts, 30M+ accounts", "searchable business profiles"], ["Data refresh", "that improves over time"], ["Waterfall enrichment", "for more complete records"]]} />

    <section className="container-x py-16"><div className="mb-8 text-center"><div className="eyebrow">How it works</div>
      <h2 className="mt-3 text-5xl font-semibold">One system. Three layers.</h2>
      <p className="mx-auto mt-4 max-w-2xl text-lg text-ink2">Data feeds intelligence. Intelligence drives execution. Execution creates more data, so every interaction makes the next one smarter.</p></div><Tabs /></section>

    <section className="container-x py-16"><div className="mb-10 max-w-2xl"><div className="eyebrow">Why ProspectWell AI</div><h2 className="mt-3 text-5xl font-semibold">AI that actually executes</h2>
      <p className="mt-4 text-lg text-ink2">Generic AI talks about pipeline. ProspectWell works on yours, using your real records.</p></div>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">{[
        ["Built on deep GTM context", "Your ICP, products and playbooks guide every draft."], ["Powered by quality data", "Search a large, regularly updated B2B database."],
        ["Optimised for deliverability", "Warm-up, rotation and reputation checks protect your sends."], ["Designed for compliance", "Opt-out handling and consent tooling help you follow GDPR and CAN-SPAM."]].map(([h, t], i) => (
        <div key={h} className="card p-7 transition hover:-translate-y-1 hover:shadow-xl"><div className="mb-5 grid h-11 w-11 place-items-center rounded-xl bg-brand-yellow font-bold">{i + 1}</div><h3 className="text-xl font-semibold">{h}</h3><p className="mt-2 text-ink2">{t}</p></div>))}</div></section>

    <section className="container-x py-12"><div className="rounded-[28px] bg-ink p-8 text-white md:p-14">
      <div className="eyebrow !text-white/60">ProspectWell for Enterprise</div>
      <h2 className="mt-3 max-w-2xl text-4xl font-semibold md:text-5xl">Don&apos;t change your workflow. Just add ProspectWell.</h2>
      <p className="mt-4 max-w-2xl text-lg text-white/75">Open by design and ready to sit alongside your existing tools from day one.</p>
      <div className="mt-10 grid gap-5 md:grid-cols-3">{[["Stay in control", "Roles, permissions and per-user credit caps for multi-team organisations."], ["Stay secure", "Row-level data isolation, encrypted transport and audited access."], ["Stay compliant", "Consent and opt-out handling built into outreach workflows."]].map(([h, t]) => (
        <div key={h} className="rounded-2xl border border-white/15 p-6"><h3 className="text-xl font-semibold">{h}</h3><p className="mt-2 text-white/70">{t}</p></div>))}</div>
      <p className="mt-6 text-sm text-white/50">Formal certifications such as SOC 2 are not claimed until audits are complete.</p>
      <Link href="/solutions/enterprise" className="btn btn-yellow mt-8">Explore for Enterprise</Link></div></section>

    <section className="container-x py-20 text-center"><h2 className="mx-auto max-w-3xl text-5xl font-semibold">Run your GTM like a system, not a set of tools</h2>
      <p className="mx-auto mt-4 max-w-xl text-lg text-ink2">Everything your team needs to find, reach and close deals, connected. Ready to get started?</p>
      <div className="mt-8 flex justify-center"><HeroForm /></div></section>
  </>);
}
