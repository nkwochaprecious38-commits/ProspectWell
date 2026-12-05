import { Suspense } from "react";
import AuthForm from "@/components/AuthForm";
export const metadata = { title: "reset-password" };
export default function P() { return <Suspense><AuthForm mode="reset" /></Suspense>; }
