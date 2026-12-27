import Link from "next/link";

export function ContactBand() {
  return (
    <section className="section border-t border-line">
      <div className="shell flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <h2 className="heading">Ask us about our products</h2>
        <Link href="/contact" className="btn btn-outline">
          Contact us
        </Link>
      </div>
    </section>
  );
}
