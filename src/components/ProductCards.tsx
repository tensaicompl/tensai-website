import Link from "next/link";
import { ViewTransition } from "react";
import type { Product } from "@/lib/products";
import { Placeholder } from "./Placeholder";
import { ProductFrame } from "./ProductFrame";
import { Reveal } from "./Reveal";

/** One picture, name and line per product. Used on the homepage. */
export function ProductCards({ products }: { products: Product[] }) {
  return (
    <ul className="grid gap-10 md:grid-cols-3 md:gap-8">
      {products.map((product, i) => (
        <li key={product.slug}>
          <Reveal index={i}>
            <Link href={`/products/${product.slug}`} className="group block">
              <ProductFrame product={product} sizes="(min-width: 768px) 380px, 90vw" />
              <h3 className="mt-5 text-lg">
                <ViewTransition name={`product-${product.slug}`} share="product-name" default="none">
                  <span className="link inline-block">{product.name}</span>
                </ViewTransition>
              </h3>
              <p className="mt-1 text-ink-2">
                {product.tagline ?? <Placeholder>one line about {product.name}</Placeholder>}
              </p>
            </Link>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
