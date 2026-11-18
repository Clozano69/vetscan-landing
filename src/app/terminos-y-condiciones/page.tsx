import type { Metadata } from "next";
import { LegalPlaceholder } from "@/components/legal-placeholder";
import { legalPages } from "@/data/vetscan-data";

const page = legalPages.terminos;

export const metadata: Metadata = {
  title: `${page.title} | Vetscan`,
  robots: { index: false, follow: false },
};

export default function TermsPage() {
  return <LegalPlaceholder page={page} />;
}
