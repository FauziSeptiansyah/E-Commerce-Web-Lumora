import type { Product } from "@lumora/types";

/**
 * Every word must appear in the name or colour. SKUs only match longer words,
 * so a single digit does not hit unrelated product codes.
 */
export function matchesQuery(product: Product, query: string) {
  const text = `${product.name} ${product.color}`.toLowerCase();
  const sku = product.sku.toLowerCase();
  return query
    .toLowerCase()
    .split(/\s+/)
    .every((word) => text.includes(word) || (word.length >= 4 && sku.includes(word)));
}
