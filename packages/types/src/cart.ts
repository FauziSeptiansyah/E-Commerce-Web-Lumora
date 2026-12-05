import type { Size } from "./catalog";

export interface CartLine {
  productId: string;
  size: Size;
  quantity: number;
}
