import { create } from "zustand";
import { persist } from "zustand/middleware";

type WishlistState = { ids: string[]; toggle: (id: string) => void };

export const useWishlist = create<WishlistState>()(
  persist(
    (set) => ({
      ids: [],
      toggle: (id) =>
        set(({ ids }) => ({ ids: ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id] })),
    }),
    { name: "lumora-wishlist" },
  ),
);
