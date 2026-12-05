import type { Product } from "@lumora/types";
import { cn } from "@lumora/ui";
import { formatRupiah } from "@/lib/format";
import { finalPrice } from "@/lib/pricing";

export function Price({ product, className }: { product: Product; className?: string }) {
  return (
    <p className={cn("flex flex-wrap items-baseline gap-x-2 text-sm", className)}>
      <span className="font-semibold">{formatRupiah(finalPrice(product))}</span>
      {product.discountPercent > 0 && (
        <s className="text-xs text-muted">{formatRupiah(product.price)}</s>
      )}
    </p>
  );
}
