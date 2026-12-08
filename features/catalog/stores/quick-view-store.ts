import { create } from "zustand";

/** UI state only: which product the quick view shows. */
export const useQuickView = create<{ productId: string | null; open: (id: string) => void; close: () => void }>()((set) => ({
  productId: null,
  open: (productId) => set({ productId }),
  close: () => set({ productId: null }),
}));
