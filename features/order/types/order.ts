import type { Order } from "@/types";
import type { CartItem } from "@/features/cart/types/cart";

export type OrderDetail = Order & { items: CartItem[]; subtotal: number; total: number };
