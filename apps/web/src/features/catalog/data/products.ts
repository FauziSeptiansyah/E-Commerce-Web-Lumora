import product1 from "@/assets/images/Product1.jpg";
import hover1 from "@/assets/images/Hover1.jpg";
import product2 from "@/assets/images/Product2.jpg";
import hover2 from "@/assets/images/Hover2.jpg";
import product3 from "@/assets/images/Product3.jpg";
import hover3 from "@/assets/images/Hover3.jpg";
import product4 from "@/assets/images/Product4.jpg";
import hover4 from "@/assets/images/Hover4.jpg";
import product5 from "@/assets/images/Product5.jpg";
import hover5 from "@/assets/images/Hover5.jpg";
import product6 from "@/assets/images/Product6.jpg";
import hover6 from "@/assets/images/Hover6.jpg";
import product7 from "@/assets/images/Product7.jpg";
import hover7 from "@/assets/images/Hover7.jpg";
import product8 from "@/assets/images/Product8.jpg";
import hover8 from "@/assets/images/Hover8.jpg";
import type { Product } from "@lumora/types";

const description = {
  id: "Deskripsi contoh. Potongan yang bersih dan nyaman dipakai sepanjang hari.",
  en: "Sample description. A clean cut that stays comfortable all day.",
};

const photos = [
  [product1, hover1, "Black"], [product2, hover2, "Khaki"], [product3, hover3, "Purple"], [product4, hover4, "White"],
  [product5, hover5, "White"], [product6, hover6, "Khaki"], [product7, hover7, "Black"], [product8, hover8, "Black"],
] as const;

// Dummy catalogue. Replaced by the catalog service later; only api.ts imports it.
export const products: Product[] = photos.map(([primary, hover, color], index) => {
  const n = index + 1;
  return {
    id: String(n),
    slug: `lorem-ipsum-${n}`,
    sku: `SP25BFAB0191${40 + index}L`,
    name: `Lorem Ipsum ${n}`,
    category: n <= 4 ? "men" : "women",
    description,
    price: 250_000,
    discountPercent: 45,
    stock: n === 2 ? 0 : 10,
    weightGram: 300,
    color,
    sizes: ["XS", "S", "M", "L"],
    images: { primary, hover },
    createdAt: `2025-0${n}-01`,
  };
});
