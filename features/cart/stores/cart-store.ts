import type { CartLine, Size } from "@/types";
import { create } from "zustand";
import { persist } from "zustand/middleware";

type CartState = {
  lines: CartLine[];
  add: (productId: string, size: Size, stock: number) => void;
  setQuantity: (productId: string, size: Size, quantity: number, stock: number) => void;
  remove: (productId: string, size: Size) => void;
  clear: () => void;
};

const same = (line: CartLine, productId: string, size: Size) =>
  line.productId === productId && line.size === size;

const clamp = (value: number, stock: number) => Math.max(1, Math.min(value, stock));

// Client-side only for now. Stock and prices must be re-validated by the order service.
export const useCart = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      add: (productId, size, stock) =>
        set(({ lines }) => {
          if (stock < 1) return { lines };
          const exists = lines.some((l) => same(l, productId, size));
          return {
            lines: exists
              ? lines.map((l) => (same(l, productId, size) ? { ...l, quantity: clamp(l.quantity + 1, stock) } : l))
              : [...lines, { productId, size, quantity: 1 }],
          };
        }),
      setQuantity: (productId, size, quantity, stock) =>
        set(({ lines }) => ({
          lines: lines.map((l) => (same(l, productId, size) ? { ...l, quantity: clamp(quantity, stock) } : l)),
        })),
      remove: (productId, size) =>
        set(({ lines }) => ({ lines: lines.filter((l) => !same(l, productId, size)) })),
      clear: () => set({ lines: [] }),
    }),
    { name: "lumora-cart" },
  ),
);
