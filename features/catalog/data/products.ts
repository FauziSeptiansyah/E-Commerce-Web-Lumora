import type { Category, Product, Size } from "@/types";
import { contract, images, type ImagePath } from "@/data/contract";

const SIZE_ORDER: Size[] = ["XS", "S", "M", "L", "XL"];
const byId = new Map(contract.categories.map((c) => [c.id, c]));

/** Web hanya mengenal "men" | "women": ambil dari kategori induk. */
function rootCategory(categoryId: string): Category {
  let node = byId.get(categoryId);
  while (node?.parentId) node = byId.get(node.parentId);
  return node?.slug === "women" ? "women" : "men";
}

// Katalog dari kontrak. Hanya produk tayang; stok = jumlah (fisik − ditahan) semua ukuran.
export const products: Product[] = contract.products
  .filter((p) => p.status === "active" && !p.deletedAt)
  .map((p) => {
    const variants = contract.productVariants.filter((v) => v.productId === p.id);
    return {
      id: p.id,
      slug: p.slug,
      sku: p.sku,
      name: p.name,
      category: rootCategory(p.categoryId),
      description: p.description,
      price: p.price,
      discountPercent: p.discountPercent,
      stock: variants.reduce((sum, v) => sum + Math.max(0, v.stockOnHand - v.stockReserved), 0),
      weightGram: p.weightGram,
      color: p.color,
      sizes: SIZE_ORDER.filter((s) => variants.some((v) => v.size === s)),
      images: { primary: images[p.imagePrimary as ImagePath], hover: images[(p.imageHover ?? p.imagePrimary) as ImagePath] },
      createdAt: p.createdAt,
    };
  });
