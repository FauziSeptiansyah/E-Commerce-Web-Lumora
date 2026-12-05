import type { Product } from "@lumora/types";

export const finalPrice = (product: Pick<Product, "price" | "discountPercent">) =>
  Math.round((product.price * (100 - product.discountPercent)) / 100);
