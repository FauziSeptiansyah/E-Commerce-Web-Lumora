import campaign1 from "@/assets/images/Campaign1.jpg";
import campaign2 from "@/assets/images/Campaign2.jpg";
import campaign3 from "@/assets/images/Campaign3.jpg";
import campaign4 from "@/assets/images/Campaign4.jpg";
import collection1 from "@/assets/images/Collection1.jpg";
import collection2 from "@/assets/images/Collection2.jpg";
import collection3 from "@/assets/images/Collection3.jpg";
import collection4 from "@/assets/images/Collection4.jpg";
import collection5 from "@/assets/images/Collection5.jpg";
import collection6 from "@/assets/images/Collection6.jpg";
import store1 from "@/assets/images/Store1.jpg";
import store2 from "@/assets/images/Store2.jpg";
import store3 from "@/assets/images/Store3.jpg";
import store4 from "@/assets/images/Store4.jpg";
import type { Editorial, Store } from "@lumora/types";

const editorial = (image: Editorial["image"], index: number): Editorial => ({
  id: String(index + 1),
  slug: `lorem-ipsum-${index + 1}`,
  title: `Lorem Ipsum ${index + 1}`,
  summary: { id: "Cerita singkat di balik koleksi ini.", en: "The short story behind this edit." },
  image,
  publishedAt: "2025-07-04",
});

export const campaigns = [campaign1, campaign2, campaign3, campaign4].map(editorial);
export const collections = [collection1, collection2, collection3, collection4, collection5, collection6].map(editorial);

export const stores: Store[] = [store1, store2, store3, store4].map((image, index) => ({
  id: String(index + 1),
  name: "Grand Indonesia | Jakarta",
  venue: "Grand Indonesia Shopping Town",
  address: "West Mall, Level 2, Unit 22-23, Jl. M.H. Thamrin No.1, Jakarta Pusat 10310",
  phone: "+62 21 310 2234",
  hours: [
    { days: "weekdays", open: "10.00", close: "22.00" },
    { days: "sunday", open: "10.00", close: "21.00" },
  ],
  image,
}));
