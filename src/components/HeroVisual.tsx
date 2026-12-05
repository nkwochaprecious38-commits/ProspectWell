const rows = [["Sample Contact A", "VP Sales", "Northwind Demo", "Verified", "92"], ["Sample Contact B", "Head of RevOps", "Contoso Demo", "Verified", "88"], ["Sample Contact C", "Founder", "Fabrikam Demo", "Likely", "81"], ["Sample Contact D", "Director, Growth", "Globex Demo", "Verified", "77"]];
export default function HeroVisual() {
  return (
    <div className="reveal relative" aria-hidden>
      <div className="absolute -inset-4 -z-10 rounded-[36px] bg-sand2" />
      <div className="card overflow-hidden shadow-2xl">
        <div className="flex items-center gap-2 border-b border-sand2 bg-white px-4 py-3"><i className="h-3 w-3 rounded-full bg-[#fc413d]" /><i className="h-3 w-3 rounded-full bg-brand-yellow" /><i className="h-3 w-3 rounded-full bg-[#00b95c]" />
          <span className="ml-3 rounded-md bg-sand px-3 py-1 text-xs text-ink2">Search · 4 of 240M+ people</span></div>
        <div className="grid grid-cols-[150px_1fr]">
          <div className="hidden space-y-1 border-r border-sand2 bg-paper p-3 text-sm sm:block">{["Search", "Lists", "Sequences", "Tasks", "Analytics"].map((x, i) => <div key={x} className={`rounded-lg px-3 py-2 ${i === 0 ? "bg-ink font-medium text-white" : "text-ink2"}`}>{x}</div>)}</div>
          <div className="col-span-2 bg-white p-4 sm:col-span-1">
            <div className="mb-3 flex flex-wrap gap-2 text-xs">{["Title: VP Sales", "Employees: 50–500", "Industry: SaaS"].map((c) => <span key={c} className="rounded-full bg-brand-yellow px-3 py-1 font-medium">{c}</span>)}</div>
            {rows.map((r) => (<div key={r[0]} className="grid grid-cols-[1.4fr_1fr_auto] items-center gap-2 border-t border-sand2 py-3 text-sm sm:grid-cols-[1.4fr_1.2fr_1fr_auto]">
              <div><div className="font-semibold">{r[0]}</div><div className="text-xs text-ink2">{r[1]}</div></div><div className="hidden text-ink2 sm:block">{r[2]}</div>
              <span className={`w-fit rounded-full px-2 py-0.5 text-xs font-medium ${r[3] === "Verified" ? "bg-[#d8f5e4] text-[#087a3d]" : "bg-sand text-ink2"}`}>{r[3]}</span>
              <span className="rounded-md bg-ink px-2 py-1 text-xs font-bold text-white">{r[4]}</span></div>))}
            <p className="mt-3 text-[11px] text-ink2">Illustrative sample data</p>
          </div>
        </div>
      </div>
    </div>
  );
}
