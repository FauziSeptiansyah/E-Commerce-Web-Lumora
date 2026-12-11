import { create } from "zustand";
import { persist } from "zustand/middleware";

type WishlistState = {
  ids: string[];
  /** Benar bila pelanggan masuk: daftar disimpan di server, bukan hanya di browser. */
  server: boolean;
  toggle: (id: string) => void;
  sync: (signedIn: boolean, ids: string[]) => void;
};

// Tamu: disimpan di browser. Pelanggan masuk: server menjadi sumber, browser hanya menampilkan.
export const useWishlist = create<WishlistState>()(
  persist(
    (set, get) => ({
      ids: [],
      server: false,
      toggle: (id) => {
        const on = !get().ids.includes(id);
        set(({ ids }) => ({ ids: on ? [...ids, id] : ids.filter((x) => x !== id) }));
        if (!get().server) return;
        void fetch("/api/wishlist", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ productId: id, on }) })
          .then((r) => r.json() as Promise<{ ids: string[] }>)
          .then((data) => set({ ids: data.ids }))
          .catch(() => set(({ ids }) => ({ ids: on ? ids.filter((x) => x !== id) : [...ids, id] })));
      },
      sync: (signedIn, ids) => set(signedIn ? { server: true, ids } : { server: false }),
    }),
    { name: "lumora-wishlist", partialize: ({ ids }) => ({ ids }) },
  ),
);
