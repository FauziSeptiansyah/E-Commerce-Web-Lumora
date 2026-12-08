import type { LocalizedText, ImageAsset } from "./common";

export type Category = "men" | "women";

export type Size = "XS" | "S" | "M" | "L" | "XL";

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  category: Category;
  description: LocalizedText;
  /** Whole Rupiah, before discount. */
  price: number;
  discountPercent: number;
  stock: number;
  weightGram: number;
  color: string;
  sizes: Size[];
  images: { primary: ImageAsset; hover: ImageAsset };
  createdAt: string;
}
