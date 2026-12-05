import { notFound } from "next/navigation";
import DetailPage from "@/components/DetailPage";
import { DETAILS } from "@/content/pages";
const pool = DETAILS.filter((d) => d.group === "solution" || d.group === "usecase");
export const dynamicParams = false;
export const generateStaticParams = () => pool.map((d) => ({ slug: d.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; return { title: pool.find((d) => d.slug === slug)?.title }; }
export default async function P({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const x = pool.find((d) => d.slug === slug); if (!x) notFound(); return <DetailPage x={x} />; }
