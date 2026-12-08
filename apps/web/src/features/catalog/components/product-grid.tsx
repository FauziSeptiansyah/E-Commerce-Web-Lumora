import type { Product } from "@lumora/types";
import { Reveal } from "@/components/common/reveal";
import { ProductCard } from "./product-card";

export function ProductGrid({ products, priorityCount = 0, columns = 4 }: { products: Product[]; priorityCount?: number; columns?: 3 | 4 }) {
  return (
    <ul className={`grid grid-cols-2 gap-x-3 gap-y-8 md:gap-x-5 ${columns === 3 ? "md:grid-cols-3" : "md:grid-cols-4"}`}>
      {products.map((product, index) => (
        <li key={product.id}>
          <Reveal delay={(index % columns) * 90}>
            <ProductCard product={product} priority={index < priorityCount} />
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
