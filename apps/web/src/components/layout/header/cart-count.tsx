"use client";

import { useCart } from "@/features/cart/stores/cart-store";
import { useHydrated } from "@/hooks/use-hydrated";

export function CartCount() {
  const hydrated = useHydrated();
  const count = useCart((s) => s.lines.reduce((sum, line) => sum + line.quantity, 0));
  if (!hydrated || count === 0) return null;
  return (
    <span className="absolute right-0.5 top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-accent px-1 text-[10px] font-bold text-white">
      {count}
    </span>
  );
}
