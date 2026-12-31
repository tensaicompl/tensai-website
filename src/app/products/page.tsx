import type { Metadata } from "next";
import Link from "next/link";
import { ViewTransition } from "react";
import { Arrow } from "@/components/Arrow";
import { ContactBand } from "@/components/ContactBand";
import { Page } from "@/components/Page";
import { Placeholder } from "@/components/Placeholder";
import { ProductFrame } from "@/components/ProductFrame";
import { Reveal } from "@/components/Reveal";
import { PRODUCTS } from "@/lib/products";

export const metadata: Metadata = {
  title: "Products",
  description: "The products TensAI has made: AgentVan, qAgent Platform and No-Merger.",
};

export default function ProductsPage() {
  return (
    <Page>
      <section className="shell pt-16 md:pt-24">
        <h1 className="title">Products</h1>
        <p className="lead mt-4 max-w-[44ch]">Three products, designed and built by TensAI.</p>
      </section>

      <div className="shell grid gap-20 pt-14 pb-[clamp(72px,9vw,128px)] md:gap-28 md:pt-20">
        {PRODUCTS.map((product, i) => (
          <Reveal key={product.slug}>
            <Link
              href={`/products/${product.slug}`}
              className="group grid items-center gap-6 md:grid-cols-2 md:gap-12"
            >
              <div className={i % 2 ? "md:order-last" : ""}>
                <ProductFrame product={product} priority={i === 0} sizes="(min-width: 768px) 560px, 90vw" />
              </div>
              <div>
                <h2 className="heading">
                  <ViewTransition name={`product-${product.slug}`} share="product-name" default="none">
                    <span className="inline-block">{product.name}</span>
                  </ViewTransition>
                </h2>
                <p className="mt-2 max-w-[44ch] text-ink-2">
                  {product.tagline ?? (
                    <Placeholder>what {product.name} does and who it is for</Placeholder>
                  )}
                </p>
                <span className="mt-5 inline-flex items-center gap-2 text-[15px]">
                  <span className="link">More about {product.name}</span>
                  <Arrow />
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>

      <ContactBand />
    </Page>
  );
}
