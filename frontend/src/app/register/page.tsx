import type { Metadata } from "next";
import { AuthPanel } from "@/components/AuthPanel";

// Thin auth form: keep out of the index so crawl budget goes to real content.
export const metadata: Metadata = { robots: { index: false, follow: true } };

export default function RegisterPage() {
  return <AuthPanel mode="register" />;
}
