"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Logo } from "./Logo";
const ITEMS = [["/app", "Dashboard"], ["/app/contacts", "Prospects"], ["/app/lists", "Lists"], ["/app/sequences", "Sequences"], ["/app/tasks", "Tasks"], ["/app/ai", "AI Assistant"], ["/app/analytics", "Analytics"], ["/app/billing", "Billing"], ["/app/settings", "Settings"]];
export default function AppNav({ email, unread }: { email: string; unread: number }) {
  const path = usePathname(); const [open, setOpen] = useState(false);
  const list = (<nav className="flex-1 space-y-1">{ITEMS.map(([h, l]) => { const on = h === "/app" ? path === h : path.startsWith(h);
    return <Link key={h} href={h} onClick={() => setOpen(false)} className={`block rounded-lg px-3 py-2.5 text-[15px] font-medium ${on ? "bg-ink text-white" : "hover:bg-black/5"}`}>{l}</Link>; })}
    <Link href="/app/notifications" onClick={() => setOpen(false)} className="flex items-center justify-between rounded-lg px-3 py-2.5 text-[15px] font-medium hover:bg-black/5">Notifications{unread > 0 && <span className="rounded-full bg-brand-yellow px-2 text-xs font-bold">{unread}</span>}</Link></nav>);
  const foot = (<div className="border-t border-sand2 pt-4"><p className="truncate text-xs text-ink2">{email}</p>
    <form action="/auth/signout" method="post"><button className="mt-2 text-sm font-semibold underline">Log out</button></form></div>);
  return (<>
    <aside className="sticky top-0 hidden h-screen w-[250px] shrink-0 flex-col border-r border-sand2 bg-paper p-5 lg:flex"><Link href="/app" className="mb-8 block"><Logo size={28} /></Link>{list}{foot}</aside>
    <div className="sticky top-0 z-40 flex items-center justify-between border-b border-sand2 bg-paper px-4 py-3 lg:hidden"><Link href="/app"><Logo size={24} /></Link>
      <button onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open} className="rounded-lg border border-line px-3 py-1.5">{open ? "✕" : "☰"}</button></div>
    {open && <div className="fixed inset-x-0 top-[57px] z-30 flex max-h-[calc(100vh-57px)] flex-col gap-4 overflow-y-auto bg-paper p-5 lg:hidden">{list}{foot}</div>}
  </>);
}
