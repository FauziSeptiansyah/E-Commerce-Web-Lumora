import type { Category, Product, Size } from "@/types";
import type * as C from "@/data/contract/types";
import { apiGet, mediaIndex, toImage } from "@/lib/api";
import { matchesQuery } from "@/features/catalog/utils/search";
import type { SortKey } from "@/features/catalog/types/catalog";
import { sortProducts } from "@/features/catalog/utils/sort";

// Katalog dari backend: GET /v1/products (harga akhir, diskon efektif, dan stok per ukuran sudah dihitung server).

type ApiProduct = C.Product & {
  effectiveDiscountPercent: number;
  variants: { id: string; size: Size; sku: string; available: number }[];
};

const SIZE_ORDER: Size[] = ["XS", "S", "M", "L", "XL"];

async function loadProducts(): Promise<Product[]> {
  const [rows, categories, media] = await Promise.all([
    apiGet<ApiProduct[]>("products?limit=200"),
    apiGet<C.Category[]>("categories"),
    mediaIndex(),
  ]);
  const byId = new Map(categories.map((c) => [c.id, c]));
  /** Web hanya mengenal "men" | "women": ambil dari kategori induk. */
  const rootOf = (id: string): Category => {
    let node = byId.get(id);
    while (node?.parentId) node = byId.get(node.parentId);
    return node?.slug === "women" ? "women" : "men";
  };

  return rows.map((p) => ({
    id: p.id,
    slug: p.slug,
    sku: p.sku,
    name: p.name,
    category: rootOf(p.categoryId),
    description: p.description,
    price: p.price,
    // Diskon efektif sudah memperhitungkan flash sale yang sedang berjalan.
    discountPercent: p.effectiveDiscountPercent,
    stock: p.variants.reduce((sum, v) => sum + Math.max(0, v.available), 0),
    weightGram: p.weightGram,
    color: p.color,
    sizes: SIZE_ORDER.filter((s) => p.variants.some((v) => v.size === s)),
    images: { primary: toImage(media, p.imagePrimary), hover: toImage(media, p.imageHover ?? p.imagePrimary) },
    createdAt: p.createdAt,
  }));
}

export async function listProducts(
  query: { category?: Category; inStock?: boolean; sort?: SortKey; q?: string } = {},
): Promise<Product[]> {
  const products = await loadProducts();
  const matches = products.filter(
    (p) =>
      (!query.category || p.category === query.category) &&
      (!query.inStock || p.stock > 0) &&
      (!query.q || matchesQuery(p, query.q)),
  );
  return sortProducts(matches, query.sort ?? "featured");
}

export async function getProduct(slug: string): Promise<Product | undefined> {
  return (await loadProducts()).find((p) => p.slug === slug);
}
