import type { Product } from "@/types";

export const finalPrice = (product: Pick<Product, "price" | "discountPercent">) =>
  Math.round((product.price * (100 - product.discountPercent)) / 100);
