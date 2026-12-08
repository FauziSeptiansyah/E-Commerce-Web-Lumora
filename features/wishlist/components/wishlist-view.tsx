"use client";

import type { Product } from "@/types";
import { Button, EmptyState } from "@/components/ui";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { Price } from "@/features/catalog/components/price";
import { Link } from "@/i18n/navigation";
import { useHydrated } from "@/hooks/use-hydrated";
import { useWishlist } from "@/features/wishlist/stores/wishlist-store";

export function WishlistView({ products }: { products: Product[] }) {
  const t = useTranslations("wishlist");
  const hydrated = useHydrated();
  const ids = useWishlist((s) => s.ids);
  const toggle = useWishlist((s) => s.toggle);
  if (!hydrated) return null;

  const items = products.filter((p) => ids.includes(p.id));
  if (items.length === 0) {
    return <EmptyState title={t("empty")} action={<Button asChild><Link href="/product">{t("browse")}</Link></Button>} />;
  }

  return (
    <ul className="grid gap-4 lg:grid-cols-2">
      {items.map((p) => (
        <li key={p.id} className="flex gap-4 rounded-2xl border border-line bg-surface p-3">
          <Image src={p.images.primary} alt="" sizes="80px" className="h-28 w-20 rounded-xl object-cover" />
          <div className="min-w-0 flex-1">
            <h2 className="truncate text-sm font-semibold">{p.name}</h2>
            <Price product={p} />
            <p className={p.stock > 0 ? "text-xs text-success" : "text-xs text-danger"}>
              {p.stock > 0 ? t("available") : t("outOfStock")}
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-4">
              <Button asChild variant="link" size="inline" className="min-h-11"><Link href={`/product/${p.slug}`}>{t("view")}</Link></Button>
              <Button variant="link" size="inline" className="min-h-11 text-danger" onClick={() => toggle(p.id)}>{t("remove")}</Button>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
