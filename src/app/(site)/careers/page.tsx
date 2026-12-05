import Link from "next/link";
export const metadata = { title: "Careers" };
export default function C() {
  return (<><section className="container-x pb-10 pt-20"><h1 className="text-5xl font-semibold md:text-6xl">Careers</h1><p className="mt-4 max-w-2xl text-xl text-ink2">There are no open roles listed right now. If you would like to be considered for future openings, send us a note.</p>
    <Link href="/contact" className="btn btn-dark mt-6">Get in touch</Link></section>
    <section className="container-x grid gap-5 py-10 md:grid-cols-3">{["Remote-friendly", "Small teams, real ownership", "Learning budget"].map((h) => <div key={h} className="card p-8 text-xl font-semibold">{h}</div>)}</section></>);
}
