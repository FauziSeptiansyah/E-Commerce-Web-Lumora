import type { CartLine, Product } from "@lumora/types";

/** A stored cart line joined with its product. */
export type CartItem = CartLine & { product: Product; total: number };
