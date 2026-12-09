import type { LocalizedText } from "./common";
import type { CartLine } from "./cart";

export type OrderStatus = "awaitingPayment" | "packed" | "shipping" | "completed" | "cancelled" | "returnRequested" | "refunded";

export interface Order {
  invoice: string;
  status: OrderStatus;
  createdAt: string;
  lines: CartLine[];
  shippingCost: number;
  discount: number;
  courier: string;
  trackingNumber: string | null;
  recipient: { address: string; phone: string };
}

export interface Voucher {
  code: string;
  percentOff: number;
  validUntil: string;
  title: LocalizedText;
}
