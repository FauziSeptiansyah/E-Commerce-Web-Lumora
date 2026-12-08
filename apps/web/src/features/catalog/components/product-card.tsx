import type { Product } from "@lumora/types";
import { Badge } from "@lumora/ui";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { ViewTransition } from "react";
import { WishlistButton } from "@/features/wishlist/components/wishlist-button";
import { Link } from "@/i18n/navigation";
import { Price } from "./price";
import { QuickViewButton } from "./quick-view-button";

const sizes = "(min-width: 1280px) 300px, (min-width: 768px) 33vw, 50vw";

export function ProductCard({ product, priority }: { product: Product; priority?: boolean }) {
  const t = useTranslations("product");
  return (
    <article className="group relative">
      <Link href={`/product/${product.slug}`} className="block">
        <ViewTransition name={`product-${product.id}`} share="morph" default="none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-sand">
            <Image src={product.images.primary} alt={product.name} fill sizes={sizes} priority={priority} className="object-cover object-[50%_20%] transition-transform duration-1000 group-hover:scale-105" />
            {/* Hover image only on devices that can hover, so phones do not download it. */}
            <Image src={product.images.hover} alt="" fill sizes={sizes} className="hidden object-cover transition-[clip-path] duration-700 [clip-path:circle(0%_at_50%_60%)] group-hover:[clip-path:circle(150%_at_50%_60%)] [@media(hover:hover)]:block" />
          </div>
        </ViewTransition>
        <h3 className="mt-3 truncate text-sm">{product.name}</h3>
        <Price product={product} className="mt-1" />
        {product.stock === 0 && <p className="mt-1 text-xs text-danger">{t("outOfStock")}</p>}
      </Link>
      {product.discountPercent > 0 && (
        <Badge className="pointer-events-none absolute left-2 top-2">-{product.discountPercent}%</Badge>
      )}
      <WishlistButton productId={product.id} name={product.name} className="absolute right-2 top-2 rounded-full bg-surface/80" />
      {/* Mouse and keyboard shortcut; touch users go straight to the product page. */}
      <div className="pointer-events-none absolute inset-x-0 top-0 hidden aspect-[4/5] items-end p-2 [@media(hover:hover)]:flex">
        <QuickViewButton productId={product.id} className="pointer-events-auto w-full translate-y-2 opacity-0 transition focus-visible:translate-y-0 focus-visible:opacity-100 group-hover:translate-y-0 group-hover:opacity-100">{t("quickView")}</QuickViewButton>
      </div>
    </article>
  );
}
