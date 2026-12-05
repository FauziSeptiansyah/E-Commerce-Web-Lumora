import type { Category, Product } from "@lumora/types";
import { products } from "@/features/catalog/data/products";
import { matchesQuery } from "@/features/catalog/utils/search";
import type { SortKey } from "@/features/catalog/types/catalog";
import { sortProducts } from "@/features/catalog/utils/sort";

// The seam to the future catalog service: swap these bodies for HTTP calls.

export async function listProducts(
  query: { category?: Category; inStock?: boolean; sort?: SortKey; q?: string } = {},
): Promise<Product[]> {
  const matches = products.filter(
    (p) =>
      (!query.category || p.category === query.category) &&
      (!query.inStock || p.stock > 0) &&
      (!query.q || matchesQuery(p, query.q)),
  );
  return sortProducts(matches, query.sort ?? "featured");
}

export async function getProduct(slug: string): Promise<Product | undefined> {
  return products.find((p) => p.slug === slug);
}
