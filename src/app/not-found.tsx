import type { Metadata } from "next";
import Link from "next/link";
import { Page } from "@/components/Page";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <Page>
      <section className="shell section min-h-[60svh]">
        <h1 className="title">Page not found</h1>
        <p className="lead mt-4 max-w-[44ch]">
          The address may be wrong, or the page may have been removed.
        </p>
        <Link href="/" className="btn btn-solid mt-8">
          Go to the homepage
        </Link>
      </section>
    </Page>
  );
}
