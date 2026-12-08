"use client";

import { useCart } from "@/features/cart/stores/cart-store";
import { useHydrated } from "@/hooks/use-hydrated";

/** `inline`: a chip inside the bag button, shown even when empty. */
export function CartCount({ inline }: { inline?: boolean }) {
  const hydrated = useHydrated();
  const count = useCart((s) => s.lines.reduce((sum, line) => sum + line.quantity, 0));
  if (inline) {
    const shown = hydrated ? count : 0;
    // The key restarts the entrance whenever the number changes.
    return <span key={shown} className="grid h-6 min-w-6 animate-rise place-items-center rounded-full bg-canvas px-1 text-[11px] font-semibold text-ink">{shown}</span>;
  }
  if (!hydrated || count === 0) return null;
  return (
    <span className="absolute right-0.5 top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-accent px-1 text-[10px] font-bold text-white">
      {count}
    </span>
  );
}
