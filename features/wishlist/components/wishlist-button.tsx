"use client";

import { cn } from "@/components/ui";
import { Heart } from "lucide-react";
import { useTranslations } from "next-intl";
import { useHydrated } from "@/hooks/use-hydrated";
import { useWishlist } from "@/features/wishlist/stores/wishlist-store";

export function WishlistButton({ productId, name, withLabel, className }: { productId: string; name: string; withLabel?: boolean; className?: string }) {
  const t = useTranslations("wishlist");
  const hydrated = useHydrated();
  const saved = useWishlist((s) => s.ids.includes(productId)) && hydrated;
  const toggle = useWishlist((s) => s.toggle);
  const label = saved ? t("remove") : t("add");

  return (
    <button
      type="button"
      onClick={() => toggle(productId)}
      aria-pressed={saved}
      aria-label={withLabel ? undefined : `${label}: ${name}`}
      className={cn("flex min-h-11 min-w-11 items-center justify-center gap-2 text-sm", className)}
    >
      <Heart className={cn("size-5 drop-shadow-sm", saved && "fill-danger text-danger")} />
      {withLabel && label}
    </button>
  );
}
