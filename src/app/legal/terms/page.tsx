import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Service",
  robots: { index: false },
};

export default function Page() {
  return <LegalPage file="terms" />;
}
