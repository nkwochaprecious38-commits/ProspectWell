import Link from "next/link";
import { Logo } from "./Logo";
import { byGroup, hrefOf } from "@/content/pages";

const col = (h: string, items: [string, string][]) => (
  <div key={h}><h5 className="mb-4 text-sm font-semibold text-white">{h}</h5>
    <ul className="space-y-2.5 text-[14px] text-white/70">{items.map(([t, l]) => <li key={t}><Link href={l} className="hover:text-white">{t}</Link></li>)}</ul></div>
);
export default function Footer() {
  return (
    <footer className="mt-24 bg-[#161614] text-white">
      <div className="container-x py-16">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_repeat(5,1fr)]">
          <div>
            <Logo light />
            <p className="mt-5 max-w-[260px] text-[14px] text-white/70">Prospect anywhere. Verified emails and phone numbers, instant outreach, one connected GTM workspace.</p>
            <div className="mt-6 flex gap-3"><Link href="/signup" className="btn btn-yellow">Get started</Link><Link href="/pricing" className="btn" style={{ border: "1px solid #555", color: "#fff" }}>Pricing</Link></div>
          </div>
          {col("Product", [["Data", "/product/data"], ["Intelligence", "/product/profile"], ["Execution", "/product/workspace"], ["Workspace", "/product/workspace"], ["Anywhere", "/product/anywhere"], ["Builder Studio", "/product/builder-studio"]])}
          {col("Features", byGroup("feature").map((f) => [f.title, hrefOf(f)]))}
          {col("Solutions", byGroup("solution").map((s) => [s.title, `/solutions/${s.slug}`]))}
          {col("Use cases", byGroup("usecase").map((s) => [s.title, `/solutions/${s.slug}`]))}
          <div className="space-y-10">
            {col("Resources", [["Academy", "/resources/academy"], ["Magazine", "/resources/magazine"], ["Knowledge Base", "/resources/knowledge-base"], ["Webinars", "/resources/webinars"], ["Customer stories", "/customers"], ["Community", "/resources/community"]])}
            {col("Company", [["Careers", "/careers"], ["About", "/about"], ["Contact us & sales", "/contact"]])}
          </div>
        </div>
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6 text-[13px] text-white/60">
          <span>ProspectWell © {new Date().getFullYear()}</span>
          <div className="flex gap-5"><Link href="/legal/privacy">Privacy Policy</Link><Link href="/legal/terms">Terms</Link><Link href="/legal/privacy#do-not-sell">Don&apos;t sell my info</Link></div>
        </div>
      </div>
    </footer>
  );
}
