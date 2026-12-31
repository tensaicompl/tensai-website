import Image from "next/image";
import { PRODUCTS, type Product } from "@/lib/products";
import { DemoPlaceholder } from "./DemoPlaceholder";
import { Window } from "./Window";

/** The main picture of a product: its screenshot, or a stand-in animation. */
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
    <Window>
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
        <DemoPlaceholder scene={PRODUCTS.findIndex((p) => p.slug === product.slug)}>
          animation
        </DemoPlaceholder>
      )}
    </Window>
  );
}
