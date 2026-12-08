"use client";

import type { Product } from "@/types";
import { Button, Sheet } from "@/components/ui";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useCartItems } from "@/features/cart/hooks/use-cart-items";
import { useCartDrawer } from "@/features/cart/stores/cart-drawer-store";
import { Link } from "@/i18n/navigation";
import { formatRupiah } from "@/lib/format";

export function CartDrawer({ products }: { products: Product[] }) {
  const t = useTranslations("cart");
  const { open, setOpen } = useCartDrawer();
  const { items, subtotal } = useCartItems(products);
  const close = () => setOpen(false);

  return (
    <Sheet open={open} onOpenChange={setOpen} side="right" title={t("added")} closeLabel={t("close")}>
      <ul className="flex-1 divide-y divide-line">
        {items.map(({ product, size, quantity, total }) => (
          <li key={`${product.id}-${size}`} className="flex animate-rise gap-3 py-3">
            <Image src={product.images.primary} alt="" sizes="64px" className="h-20 w-16 rounded-xl object-cover" />
            <div className="min-w-0 text-sm">
              <p className="truncate font-semibold">{product.name}</p>
              <p className="text-xs text-muted">{product.color} / {size} × {quantity}</p>
              <p>{formatRupiah(total)}</p>
            </div>
          </li>
        ))}
      </ul>
      <div className="space-y-3 border-t border-line pt-4">
        <p className="flex justify-between font-semibold"><span>{t("subtotal")}</span><span>{formatRupiah(subtotal)}</span></p>
        <Button asChild size="lg" block><Link href="/checkout" onClick={close}>{t("checkout")}</Link></Button>
        <Button asChild variant="outline" size="lg" block><Link href="/cart" onClick={close}>{t("viewCart")}</Link></Button>
      </div>
    </Sheet>
  );
}
