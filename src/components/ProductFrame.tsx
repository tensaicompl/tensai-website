import Image from "next/image";
import type { Product } from "@/lib/products";
import { Placeholder } from "./Placeholder";

/** A product screenshot inside a plain window. */
export function ProductFrame({
  product,
  priority = false,
  sizes,
}: {
  product: Product;
  priority?: boolean;
  sizes: string;
}) {
  return (
    <div className="frame">
      <div className="window">
        <div className="window-bar" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        {product.screenshot ? (
          <div className="relative flex-1">
            <Image
              src={product.screenshot}
              alt={`${product.name} screenshot`}
              fill
              sizes={sizes}
              priority={priority}
              className="object-cover object-top"
            />
          </div>
        ) : (
          <div className="grid flex-1 place-items-center p-4 text-center">
            <Placeholder>screenshot</Placeholder>
          </div>
        )}
      </div>
    </div>
  );
}
