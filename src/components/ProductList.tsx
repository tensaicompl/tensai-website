import Link from "next/link";
import { ViewTransition } from "react";
import type { Product } from "@/lib/products";
import { Arrow } from "./Arrow";
import { Placeholder } from "./Placeholder";

/** Quiet rows: name, one line about it, arrow. */
export function ProductList({ products }: { products: Product[] }) {
  return (
    <ul className="rows">
      {products.map((product) => (
        <li key={product.slug}>
          <Link
            href={`/products/${product.slug}`}
            className="group row row-with-arrow"
          >
            <span className="font-display text-[17px] font-medium tracking-[-0.03em]">
              <ViewTransition name={`product-${product.slug}`} share="product-name" default="none">
                <span className="link inline-block">{product.name}</span>
              </ViewTransition>
            </span>
            <span className="col-start-1 row-start-2 text-ink-2 sm:col-start-2 sm:row-start-1">
              {product.tagline ?? <Placeholder>one line about {product.name}</Placeholder>}
            </span>
            <span className="col-start-2 row-span-2 row-start-1 sm:col-start-3 sm:row-span-1">
              <Arrow />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
