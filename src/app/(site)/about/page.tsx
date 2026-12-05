export const metadata = { title: "Our story" };
export default function A() {
  return (<><section className="container-x pb-10 pt-20"><div className="eyebrow">Our story</div><h1 className="mt-3 max-w-4xl text-5xl font-semibold md:text-6xl">We are building the calmer way to do B2B outbound</h1>
    <p className="mt-5 max-w-2xl text-xl text-ink2">Sales teams juggle data vendors, sequencers, dialers and spreadsheets. ProspectWell puts them in one workspace so people spend their time on conversations.</p></section>
    <section className="container-x grid gap-5 py-10 md:grid-cols-3">{[["Honest data", "We label sample data and never claim numbers we cannot back up."], ["Respect for recipients", "Opt-outs and consent are part of the workflow."], ["Useful AI", "Assistants work from your real records and show their work."]].map(([h, t]) => <div key={h} className="card p-8"><h2 className="text-2xl font-semibold">{h}</h2><p className="mt-2 text-ink2">{t}</p></div>)}</section></>);
}
