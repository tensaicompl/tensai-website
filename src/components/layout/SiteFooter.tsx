import Link from "next/link";
import { Logo } from "@/components/Logo";
import { PRODUCTS } from "@/lib/products";

const COLUMNS = [
  {
    heading: "Products",
    links: PRODUCTS.map((p) => ({ label: p.name, href: `/products/${p.slug}` })),
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy", href: "/legal/privacy" },
      { label: "Terms", href: "/legal/terms" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-line pt-14 pb-10 text-sm">
      <div className="shell grid grid-cols-2 gap-10 md:grid-cols-[2fr_1fr_1fr_1fr]">
        <div className="col-span-2 md:col-span-1">
          <Link href="/" aria-label="TensAI home" className="inline-block">
            <Logo />
          </Link>
          <p className="mt-4 text-ink-3">&copy; 2026 TensAI P.S.A.</p>
        </div>
        {COLUMNS.map((column) => (
          <nav key={column.heading} aria-label={column.heading}>
            <p className="text-ink-3">{column.heading}</p>
            <ul className="mt-2">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="group inline-block py-1.5">
                    <span className="link">{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="shell mt-10 border-t border-line pt-6 text-xs leading-relaxed text-ink-3">
        TENSAI PROSTA SPÓŁKA AKCYJNA, Bulwar Dedala 6/2, 54-130 Wrocław, Poland; registered by the
        District Court for Wrocław-Fabryczna, 6th Commercial Division of the National Court
        Register, KRS 0001252752; NIP 8943290346; share capital PLN 15,000.
      </div>
    </footer>
  );
}
