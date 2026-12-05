"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
export default function HeroForm({ dark = false }: { dark?: boolean }) {
  const r = useRouter(); const [e, setE] = useState("");
  return (
    <form onSubmit={(ev) => { ev.preventDefault(); r.push(`/signup?email=${encodeURIComponent(e)}`); }} className="flex w-full max-w-[520px] flex-col gap-3 sm:flex-row">
      <input className="input" type="email" required placeholder="Work email" value={e} onChange={(x) => setE(x.target.value)} aria-label="Work email" />
      <button className={`btn whitespace-nowrap ${dark ? "btn-yellow" : "btn-yellow"}`}>Sign up for free</button>
    </form>
  );
}
