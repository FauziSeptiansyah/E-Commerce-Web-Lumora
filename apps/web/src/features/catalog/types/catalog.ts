import type { Category } from "@lumora/types";
import type { SORT_KEYS } from "@/features/catalog/constants/sort";

export type SortKey = (typeof SORT_KEYS)[number];

export type CatalogFilters = { category?: Category; inStock: boolean; sort: SortKey; q?: string };
