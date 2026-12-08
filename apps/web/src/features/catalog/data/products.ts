import product1 from "@/assets/images/products/product-1.webp";
import hover1 from "@/assets/images/products/product-1-detail.webp";
import product2 from "@/assets/images/products/product-2.webp";
import hover2 from "@/assets/images/products/product-2-detail.webp";
import product3 from "@/assets/images/products/product-3.webp";
import hover3 from "@/assets/images/products/product-3-detail.webp";
import product4 from "@/assets/images/products/product-4.webp";
import hover4 from "@/assets/images/products/product-4-detail.webp";
import product5 from "@/assets/images/products/product-5.webp";
import hover5 from "@/assets/images/products/product-5-detail.webp";
import product6 from "@/assets/images/products/product-6.webp";
import hover6 from "@/assets/images/products/product-6-detail.webp";
import product7 from "@/assets/images/products/product-7.webp";
import hover7 from "@/assets/images/products/product-7-detail.webp";
import product8 from "@/assets/images/products/product-8.webp";
import hover8 from "@/assets/images/products/product-8-detail.webp";
import type { Product } from "@lumora/types";

type Entry = Pick<Product, "slug" | "name" | "category" | "price" | "color" | "sizes" | "images" | "description">;

// Sample names and prices.
const entries: Entry[] = [
  {
    slug: "archive-patch-hoodie", name: "Archive Patch Hoodie", category: "men", price: 549000, color: "Onyx", sizes: ["S", "M", "L", "XL"],
    images: { primary: product1, hover: hover1 },
    description: { id: "Fleece 330gsm berbulu halus dengan potongan boxy dan sablon patch arsip di dada serta saku.", en: "330gsm brushed fleece in a boxy fit, finished with screen-printed archive patches on the chest and pocket." },
  },
  {
    slug: "utility-chore-jacket", name: "Utility Chore Jacket", category: "men", price: 689000, color: "Khaki", sizes: ["S", "M", "L", "XL"],
    images: { primary: product2, hover: hover2 },
    description: { id: "Twill katun dengan empat saku tempel, ujung lurus, dan kancing bergaya tanduk.", en: "Garment-dyed cotton twill with four patch pockets, a straight hem and horn-effect buttons." },
  },
  {
    slug: "heart-print-tee", name: "Heart Print Tee", category: "men", price: 229000, color: "Ultraviolet", sizes: ["S", "M", "L", "XL"],
    images: { primary: product3, hover: hover3 },
    description: { id: "Katun combed 240gsm, longgar di badan, dengan grafis hati timbul di dada.", en: "240gsm combed cotton, relaxed through the body, with a puff-print heart graphic on the chest." },
  },
  {
    slug: "pique-long-sleeve-polo", name: "Piqué Long Sleeve Polo", category: "men", price: 399000, color: "Chalk", sizes: ["S", "M", "L", "XL"],
    images: { primary: product4, hover: hover4 },
    description: { id: "Rajut piqué katun dengan kerah lembut, plaket tiga kancing, dan bordir senada.", en: "Cotton piqué knit with a soft spread collar, three-button placket and a tonal embroidered crest." },
  },
  {
    slug: "raglan-boxy-crop-tee", name: "Raglan Boxy Crop Tee", category: "women", price: 199000, color: "Off White", sizes: ["XS", "S", "M", "L"],
    images: { primary: product5, hover: hover5 },
    description: { id: "Lengan raglan pada potongan crop boxy dengan bordir senada di ujung bawah.", en: "Raglan sleeves on a cropped, boxy body with a tonal script embroidered at the hem." },
  },
  {
    slug: "washed-cropped-trucker", name: "Washed Cropped Trucker", category: "women", price: 599000, color: "Butter", sizes: ["XS", "S", "M", "L"],
    images: { primary: product6, hover: hover6 },
    description: { id: "Kanvas stone-wash berpotongan crop dengan bahu turun dan manset kancing jepret.", en: "Stone-washed canvas in a cropped length, with dropped shoulders and snap-button cuffs." },
  },
  {
    slug: "textured-kimono-set", name: "Textured Kimono Set", category: "women", price: 749000, color: "Ink", sizes: ["S", "M", "L"],
    images: { primary: product7, hover: hover7 },
    description: { id: "Kimono terbuka bertekstur dengan celana tali senada. Dijual satu set.", en: "Crinkle-textured open kimono with matching drawstring trousers. Sold as a set." },
  },
  {
    slug: "union-club-rugby-polo", name: "Union Club Rugby Polo", category: "women", price: 459000, color: "Black", sizes: ["XS", "S", "M", "L"],
    images: { primary: product8, hover: hover8 },
    description: { id: "Polo rugby jersey tebal dengan lambang klub bergaya vintage di dada.", en: "Heavy jersey rugby polo with a vintage club crest printed across the chest." },
  },
];

// Dummy catalogue. Replaced by the catalog service later; only api.ts imports it.
export const products: Product[] = entries.map((entry, index) => ({
  ...entry,
  id: String(index + 1),
  sku: `SP25BFAB0191${40 + index}L`,
  discountPercent: 0,
  stock: 10,
  weightGram: 300,
  createdAt: `2025-0${index + 1}-01`,
}));
