"use client";

import type { Product, Size } from "@lumora/types";
import { Button, cn } from "@lumora/ui";
import { Check } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { useRouter } from "@/i18n/navigation";
import { useCartDrawer } from "@/features/cart/stores/cart-drawer-store";
import { useCart } from "@/features/cart/stores/cart-store";
import { flyToCart } from "@/features/cart/utils/fly-to-cart";

type Props = {
  product: Product;
  /** Inside a dialog: no fixed bar and no "buy now". */
  compact?: boolean;
  flySource?: () => Element | null;
  onAdded?: () => void;
};

export function AddToCart({ product, compact, flySource, onAdded }: Props) {
  const t = useTranslations("product");
  const router = useRouter();
  const add = useCart((s) => s.add);
  const openDrawer = useCartDrawer((s) => s.setOpen);
  const [size, setSize] = useState<Size>(product.sizes[0]);
  const [added, setAdded] = useState(false);
  const soldOut = product.stock < 1;

  const addCurrent = () => {
    add(product.id, size, product.stock);
    setAdded(true);
  };

  const addAndShow = async () => {
    addCurrent();
    const source = flySource ? flySource() : document.querySelector("[data-fly-source]");
    await flyToCart(source, product.images.primary.src);
    onAdded?.();
    openDrawer(true);
  };

  return (
    <div className="space-y-5">
      <fieldset>
        <legend className="mb-2 text-xs font-semibold uppercase tracking-wider">{t("size")}: {size}</legend>
        <div className="flex flex-wrap gap-2">
          {product.sizes.map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={option === size}
              onClick={() => { setSize(option); setAdded(false); }}
              className={cn("size-12 rounded-xl border text-xs font-semibold", option === size ? "border-ink bg-ink text-canvas" : "border-line bg-surface")}
            >
              {option}
            </button>
          ))}
        </div>
      </fieldset>

      {/* Sticks above the bottom navigation on phones. */}
      <div className={cn("flex gap-2", !compact && "fixed inset-x-0 bottom-16 z-30 border-t border-line bg-canvas p-3 md:static md:border-0 md:p-0")}>
        <Button size="lg" className="flex-1 px-3" disabled={soldOut} onClick={addAndShow}>
          {added && <Check aria-hidden className="size-4 animate-rise" />}
          {soldOut ? t("outOfStock") : t("addToCart")}
        </Button>
        {!compact && <Button size="lg" variant="outline" className="px-4" disabled={soldOut} onClick={() => { addCurrent(); router.push("/checkout"); }}>
          {t("buyNow")}
        </Button>}
      </div>
      <p role="status" className="min-h-5 text-sm text-success">{added ? t("added") : ""}</p>
    </div>
  );
}
