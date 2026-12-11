"use client";

import { useEffect } from "react";
import { useWishlist } from "@/features/wishlist/stores/wishlist-store";

/** Sekali saat halaman dibuka: bila pelanggan masuk, ambil wishlist dari server. */
export function WishlistSync() {
  useEffect(() => {
    void fetch("/api/wishlist")
      .then((r) => r.json() as Promise<{ signedIn: boolean; ids: string[] }>)
      .then((data) => useWishlist.getState().sync(data.signedIn, data.ids))
      .catch(() => undefined);
  }, []);
  return null;
}
