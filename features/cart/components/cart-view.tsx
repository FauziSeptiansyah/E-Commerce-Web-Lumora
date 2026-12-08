"use client";

import type { Product } from "@/types";
import { Button, Card, EmptyState } from "@/components/ui";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { VoucherForm } from "@/features/order/components/voucher-form";
import { Link } from "@/i18n/navigation";
import { formatRupiah } from "@/lib/format";
import { useCart } from "@/features/cart/stores/cart-store";
import { useCartItems } from "@/features/cart/hooks/use-cart-items";

export function CartView({ products }: { products: Product[] }) {
  const t = useTranslations("cart");
  const { hydrated, items, subtotal } = useCartItems(products);
  const { setQuantity, remove } = useCart.getState();

  if (!hydrated) return <div className="min-h-64" />;
  if (items.length === 0) {
    return <EmptyState title={t("empty")} action={<Button asChild><Link href="/product">{t("browse")}</Link></Button>} />;
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_22rem] lg:items-start">
      <ul className="divide-y divide-line border-y border-line">
        {items.map(({ product, size, quantity, total }) => (
          <li key={`${product.id}-${size}`} className="flex gap-4 py-4">
            <Link href={`/product/${product.slug}`} className="shrink-0">
              <Image src={product.images.primary} alt={product.name} sizes="96px" className="h-32 w-24 rounded-xl object-cover" />
            </Link>
            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <h2 className="truncate text-sm font-semibold">{product.name}</h2>
                  <p className="text-xs text-muted">{product.color} / {size} · {product.weightGram} g</p>
                </div>
                <button type="button" className="-mr-3 -mt-3 grid size-11 shrink-0 place-items-center text-muted hover:text-danger" aria-label={t("removeItem", { name: product.name })} onClick={() => remove(product.id, size)}>
                  <Trash2 className="size-4" />
                </button>
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center border border-line bg-surface">
                  <button type="button" className="grid size-11 place-items-center disabled:opacity-30" disabled={quantity <= 1} aria-label={t("decrease")} onClick={() => setQuantity(product.id, size, quantity - 1, product.stock)}>
                    <Minus className="size-4" />
                  </button>
                  <span className="w-8 text-center text-sm" aria-live="polite">{quantity}</span>
                  <button type="button" className="grid size-11 place-items-center disabled:opacity-30" disabled={quantity >= product.stock} aria-label={t("increase")} onClick={() => setQuantity(product.id, size, quantity + 1, product.stock)}>
                    <Plus className="size-4" />
                  </button>
                </div>
                <p className="text-sm font-semibold">{formatRupiah(total)}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <Card className="space-y-5 lg:sticky lg:top-24">
        <div className="flex justify-between text-lg font-semibold">
          <span>{t("subtotal")}</span>
          <span>{formatRupiah(subtotal)}</span>
        </div>
        <p className="text-xs text-muted">{t("shippingNote")}</p>
        <VoucherForm />
        <Button asChild block size="lg"><Link href="/checkout">{t("checkout")}</Link></Button>
      </Card>
    </div>
  );
}
