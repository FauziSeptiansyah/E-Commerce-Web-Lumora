import campaign1 from "@/assets/images/campaigns/campaign-1.webp";
import campaign2 from "@/assets/images/campaigns/campaign-2.webp";
import campaign3 from "@/assets/images/campaigns/campaign-3.webp";
import campaign4 from "@/assets/images/campaigns/campaign-4.webp";
import collection1 from "@/assets/images/collections/collection-1.webp";
import collection2 from "@/assets/images/collections/collection-2.webp";
import collection3 from "@/assets/images/collections/collection-3.webp";
import collection4 from "@/assets/images/collections/collection-4.webp";
import collection5 from "@/assets/images/collections/collection-5.webp";
import collection6 from "@/assets/images/collections/collection-6.webp";
import store1 from "@/assets/images/stores/store-1.webp";
import store2 from "@/assets/images/stores/store-2.webp";
import store3 from "@/assets/images/stores/store-3.webp";
import store4 from "@/assets/images/stores/store-4.webp";
import type { Editorial, Store } from "@lumora/types";

const editorial = (titles: string[]) => (image: Editorial["image"], index: number): Editorial => ({
  id: String(index + 1),
  slug: titles[index].toLowerCase().replaceAll(" ", "-"),
  title: titles[index],
  summary: { id: "Cerita singkat di balik koleksi ini.", en: "The short story behind this edit." },
  image,
  publishedAt: "2025-07-04",
});

export const campaigns = [campaign1, campaign2, campaign3, campaign4].map(editorial(["Neon Hours", "Rock Garden", "Forest Floor", "Quiet House"]));
export const collections = [collection1, collection2, collection3, collection4, collection5, collection6].map(editorial(["Resort Overshirt", "Embroidered Camp Shirt", "Olive Trench", "Cocoa Tie Dress", "Lounge Tee Set", "Cat-Eye Shades"]));

// Sample addresses; replace with the real ones before launch.
export const stores: Store[] = [
  { name: "Jakarta", venue: "Senopati", address: "Jl. Senopati No. 24, Kebayoran Baru", image: store1 },
  { name: "Bandung", venue: "Braga", address: "Jl. Braga No. 61, Sumur Bandung", image: store2 },
  { name: "Surabaya", venue: "Tunjungan Plaza 6", address: "Tunjungan Plaza 6, Level 2", image: store3 },
  { name: "Bali", venue: "Canggu", address: "Jl. Batu Mejan, Canggu", image: store4 },
].map((store, index) => ({
  ...store,
  id: String(index + 1),
  phone: "+62 21 310 2234",
  hours: [
    { days: "weekdays", open: "10.00", close: "22.00" },
    { days: "sunday", open: "10.00", close: "21.00" },
  ],
}));
