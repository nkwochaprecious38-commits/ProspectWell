import { redirect } from "next/navigation";
import AppNav from "@/components/AppNav";
import { supabaseServer } from "@/lib/supabase/server";
export const metadata = { title: "App", robots: { index: false } };
export const dynamic = "force-dynamic";

function Setup() {
  return (<div className="mx-auto max-w-2xl p-10"><h1 className="text-3xl font-semibold">One-time database setup needed</h1>
    <p className="mt-3 text-ink2">Your account is signed in, but the ProspectWell tables do not exist in this Supabase project yet. Open <b>Supabase Dashboard → SQL Editor</b>, paste the contents of <code>supabase/schema.sql</code> from the repository, and run it. Then refresh this page.</p></div>);
}
export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const sb = await supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) redirect("/login");
  const { data: unreadRows, error } = await sb.from("pw_notifications").select("id").eq("read", false).limit(99);
  const missing = !!error;
  const count = unreadRows?.length ?? 0;
  return (<div className="flex min-h-screen flex-col lg:flex-row"><AppNav email={user.email ?? ""} unread={count} />
    <main className="min-w-0 flex-1 p-5 md:p-10">{missing ? <Setup /> : children}</main></div>);
}
