import type { Product } from "@lumora/types";
import { SORT_KEYS } from "@/features/catalog/constants/sort";
import type { SortKey } from "@/features/catalog/types/catalog";
import { finalPrice } from "@/lib/pricing";

const comparators: Record<SortKey, (a: Product, b: Product) => number> = {
  featured: () => 0,
  nameAsc: (a, b) => a.name.localeCompare(b.name),
  nameDesc: (a, b) => b.name.localeCompare(a.name),
  priceAsc: (a, b) => finalPrice(a) - finalPrice(b),
  priceDesc: (a, b) => finalPrice(b) - finalPrice(a),
  oldest: (a, b) => a.createdAt.localeCompare(b.createdAt),
  newest: (a, b) => b.createdAt.localeCompare(a.createdAt),
};

export const sortProducts = (items: Product[], key: SortKey) => [...items].sort(comparators[key]);
export const toSortKey = (value: unknown): SortKey => SORT_KEYS.find((key) => key === value) ?? "featured";
