import Link from "next/link";
import { Logo } from "@/components/Logo";
export default function L({ children }: { children: React.ReactNode }) {
  return (<div className="grid min-h-screen lg:grid-cols-2">
    <div className="flex flex-col px-6 py-8 sm:px-12"><Link href="/"><Logo /></Link><div className="m-auto w-full max-w-[420px] py-10">{children}</div></div>
    <div className="hidden bg-ink p-14 text-white lg:flex lg:flex-col lg:justify-center"><h2 className="max-w-md text-5xl font-semibold leading-tight">Find the right people. Reach them well.</h2>
      <ul className="mt-8 space-y-4 text-lg text-white/80"><li>✓ Search and list-building in one workspace</li><li>✓ AI drafts grounded in real contact data</li><li>✓ Credits and usage you can see</li></ul></div></div>);
}
