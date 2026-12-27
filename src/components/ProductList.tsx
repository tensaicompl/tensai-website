import Link from "next/link";
import { ViewTransition } from "react";
import type { Product } from "@/lib/products";
import { Arrow } from "./Arrow";
import { Placeholder } from "./Placeholder";

/** Quiet rows: name, one line about it, arrow. */
export function ProductList({ products }: { products: Product[] }) {
  return (
    <ul className="border-t border-line">
      {products.map((product) => (
        <li key={product.slug} className="border-b border-line">
          <Link
            href={`/products/${product.slug}`}
            className="group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 py-5 sm:grid-cols-[200px_1fr_auto]"
          >
            <span className="text-[17px] font-medium">
              <ViewTransition name={`product-${product.slug}`} share="product-name" default="none">
                <span className="link inline-block">{product.name}</span>
              </ViewTransition>
            </span>
            <span className="col-start-1 row-start-2 text-ink-2 sm:col-start-2 sm:row-start-1">
              {product.tagline ?? <Placeholder>one line about {product.name}</Placeholder>}
            </span>
            <Arrow />
          </Link>
        </li>
      ))}
    </ul>
  );
}
