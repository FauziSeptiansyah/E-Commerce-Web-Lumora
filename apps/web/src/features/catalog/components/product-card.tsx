import type { Product } from "@lumora/types";
import { Badge } from "@lumora/ui";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { WishlistButton } from "@/features/wishlist/components/wishlist-button";
import { Link } from "@/i18n/navigation";
import { Price } from "./price";

const sizes = "(min-width: 1280px) 300px, (min-width: 768px) 33vw, 50vw";

export function ProductCard({ product, priority }: { product: Product; priority?: boolean }) {
  const t = useTranslations("product");
  return (
    <article className="group relative">
      <Link href={`/product/${product.slug}`} className="block">
        <div className="relative aspect-[3/4] overflow-hidden bg-sand">
          <Image src={product.images.primary} alt={product.name} fill sizes={sizes} priority={priority} className="object-cover" />
          {/* Hover image only on devices that can hover, so phones do not download it. */}
          <Image src={product.images.hover} alt="" fill sizes={sizes} className="hidden object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100 [@media(hover:hover)]:block" />
        </div>
        <h3 className="mt-3 truncate text-sm">{product.name}</h3>
        <Price product={product} className="mt-1" />
        {product.stock === 0 && <p className="mt-1 text-xs text-danger">{t("outOfStock")}</p>}
      </Link>
      {product.discountPercent > 0 && (
        <Badge className="pointer-events-none absolute left-2 top-2">-{product.discountPercent}%</Badge>
      )}
      <WishlistButton productId={product.id} name={product.name} className="absolute right-1 top-1" />
    </article>
  );
}
