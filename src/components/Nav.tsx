"use client";
import Link from "next/link";
import { useState } from "react";
import { Logo } from "./Logo";
import { NAV } from "@/content/site";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [sub, setSub] = useState<string | null>(null);
  return (
    <header className="sticky top-0 z-50 border-b border-sand2 bg-sand/90 backdrop-blur">
      <div className="container-x flex h-[72px] items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/" aria-label="ProspectWell home"><Logo /></Link>
          <nav className="hidden items-center gap-1 lg:flex">
            {NAV.map((n) => (
              <div key={n.label} className="group relative">
                <button className="rounded-lg px-3 py-2 text-[15px] font-medium hover:bg-black/5">{n.label} <span className="text-xs">▾</span></button>
                <div className="invisible absolute left-0 top-full w-max max-w-[92vw] pt-2 opacity-0 transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  <div className="card flex gap-8 p-6 shadow-xl">
                    {n.cols.map((c) => (
                      <div key={c.h} className="min-w-[200px]">
                        <div className="eyebrow mb-3">{c.h}</div>
                        <ul className="space-y-1">
                          {c.items.map(([t, s, h]) => (
                            <li key={t + h}><Link href={h} className="block rounded-lg px-2 py-1.5 hover:bg-sand">
                              <span className="text-[15px] font-medium">{t}</span>
                              {s && <span className="block max-w-[240px] text-[13px] text-ink2">{s}</span>}
                            </Link></li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
            <Link href="/customers" className="rounded-lg px-3 py-2 text-[15px] font-medium hover:bg-black/5">Customers</Link>
            <Link href="/pricing" className="rounded-lg px-3 py-2 text-[15px] font-medium hover:bg-black/5">Pricing</Link>
          </nav>
        </div>
        <div className="hidden items-center gap-3 lg:flex">
          <Link href="/login" className="px-3 py-2 text-[15px] font-medium">Log in</Link>
          <Link href="/contact" className="btn btn-ghost">Get a demo</Link>
          <Link href="/signup" className="btn btn-yellow">Sign up for free</Link>
        </div>
        <button className="rounded-lg border border-line px-3 py-2 lg:hidden" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>{open ? "✕" : "☰"}</button>
      </div>
      {open && (
        <div className="max-h-[80vh] overflow-y-auto border-t border-sand2 bg-sand px-6 pb-6 lg:hidden">
          {NAV.map((n) => (
            <div key={n.label} className="border-b border-sand2 py-3">
              <button className="flex w-full items-center justify-between text-lg font-semibold" onClick={() => setSub(sub === n.label ? null : n.label)}>{n.label}<span>{sub === n.label ? "−" : "+"}</span></button>
              {sub === n.label && n.cols.map((c) => (
                <div key={c.h} className="mt-3"><div className="eyebrow mb-1">{c.h}</div>
                  {c.items.map(([t, , h]) => <Link key={t + h} href={h} onClick={() => setOpen(false)} className="block py-1.5 text-[15px]">{t}</Link>)}</div>
              ))}
            </div>
          ))}
          <Link href="/customers" className="block border-b border-sand2 py-3 text-lg font-semibold">Customers</Link>
          <Link href="/pricing" className="block border-b border-sand2 py-3 text-lg font-semibold">Pricing</Link>
          <div className="mt-4 grid gap-3"><Link href="/signup" className="btn btn-yellow">Sign up for free</Link><Link href="/login" className="btn btn-ghost">Log in</Link></div>
        </div>
      )}
    </header>
  );
}
