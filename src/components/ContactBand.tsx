import Link from "next/link";

export function ContactBand() {
  return (
    <section className="section border-t border-line">
      <div className="shell flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <h2 className="heading">Let&rsquo;s talk about what AI can do for you</h2>
        <Link href="/contact" className="btn btn-outline">
          Talk to us
        </Link>
      </div>
    </section>
  );
}
