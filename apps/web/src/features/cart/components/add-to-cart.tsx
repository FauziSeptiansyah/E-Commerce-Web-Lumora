"use client";

import type { Product, Size } from "@lumora/types";
import { Button, cn } from "@lumora/ui";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { useRouter } from "@/i18n/navigation";
import { useCart } from "@/features/cart/stores/cart-store";

export function AddToCart({ product }: { product: Product }) {
  const t = useTranslations("product");
  const router = useRouter();
  const add = useCart((s) => s.add);
  const [size, setSize] = useState<Size>(product.sizes[0]);
  const [added, setAdded] = useState(false);
  const soldOut = product.stock < 1;

  const addCurrent = () => {
    add(product.id, size, product.stock);
    setAdded(true);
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
              className={cn("size-12 border text-xs font-semibold", option === size ? "border-ink bg-ink text-canvas" : "border-line bg-surface")}
            >
              {option}
            </button>
          ))}
        </div>
      </fieldset>

      {/* Sticks above the bottom navigation on phones. */}
      <div className="fixed inset-x-0 bottom-16 z-30 flex gap-2 border-t border-line bg-canvas p-3 md:static md:border-0 md:p-0">
        <Button size="lg" className="flex-1 px-3" disabled={soldOut} onClick={addCurrent}>
          {soldOut ? t("outOfStock") : t("addToCart")}
        </Button>
        <Button size="lg" variant="outline" className="px-4" disabled={soldOut} onClick={() => { addCurrent(); router.push("/checkout"); }}>
          {t("buyNow")}
        </Button>
      </div>
      <p role="status" className="min-h-5 text-sm text-success">{added ? t("added") : ""}</p>
    </div>
  );
}
