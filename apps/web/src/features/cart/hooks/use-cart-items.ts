import type { Product } from "@lumora/types";
import { finalPrice } from "@/lib/pricing";
import { useHydrated } from "@/hooks/use-hydrated";
import { useCart } from "@/features/cart/stores/cart-store";

/** Joins stored cart lines with catalogue data; prices are never read from localStorage. */
export function useCartItems(products: Product[]) {
  const hydrated = useHydrated();
  const lines = useCart((s) => s.lines);
  const items = lines.flatMap((line) => {
    const product = products.find((p) => p.id === line.productId);
    return product ? [{ ...line, product, total: finalPrice(product) * line.quantity }] : [];
  });
  return { hydrated, items, subtotal: items.reduce((sum, item) => sum + item.total, 0) };
}
