import type { Order, OrderStatus } from "@/types";
import type * as C from "@/data/contract/types";
import type { OrderDetail } from "@/features/order/types/order";
import { listProducts } from "@/features/catalog/services/catalog-service";
import { apiGet } from "@/lib/api";
import { finalPrice } from "@/lib/pricing";
import { meRequest } from "@/lib/session";
import { vouchers } from "@/features/order/data/orders";

// Pesanan pelanggan dari backend: GET /v1/me/orders (daftar) dan /v1/me/orders/{id} (rinci, dengan barang dan pengiriman).

type ApiOrder = C.Order & { items?: C.OrderItem[]; shipment?: C.Shipment | null; paymentPage?: { redirectUrl?: string } | null };

const STATUS: Record<C.OrderStatus, OrderStatus> = {
  pending_payment: "awaitingPayment", packed: "packed", shipped: "shipping", completed: "completed",
  cancelled: "cancelled", return_requested: "returnRequested", refunded: "refunded",
};

function toOrder(o: ApiOrder, methods: Map<string, C.ShippingMethod>): Order {
  const method = o.shipment ? methods.get(o.shipment.methodId) : undefined;
  const a = o.shippingAddress;
  return {
    invoice: o.orderNumber,
    status: STATUS[o.status],
    createdAt: o.placedAt,
    lines: (o.items ?? []).map((i) => ({ productId: i.productId, size: i.size, quantity: i.quantity, unitPrice: i.finalUnitPrice })),
    shippingCost: o.shippingFee,
    discount: o.voucherDiscount + o.memberDiscount + o.shippingDiscount,
    courier: method ? `${method.courierName} ${method.serviceName.toUpperCase()}` : "",
    trackingNumber: o.shipment?.trackingNumber ?? null,
    recipient: { address: [a.street, a.city, a.province, a.postalCode].join(", "), phone: a.phone },
  };
}

async function withTotals(order: Order, grandTotal: number): Promise<OrderDetail> {
  const products = await listProducts();
  const items = order.lines.flatMap((line) => {
    const product = products.find((p) => p.id === line.productId);
    return product ? [{ ...line, product, total: (line.unitPrice ?? finalPrice(product)) * line.quantity }] : [];
  });
  return { ...order, items, subtotal: items.reduce((sum, item) => sum + item.total, 0), total: grandTotal };
}

const methodsById = async () => new Map((await apiGet<C.ShippingMethod[]>("shipping-methods")).map((m) => [m.id, m]));

/** Daftar pesanan: tanpa barang, cukup untuk status dan total. */
export async function listOrders(): Promise<OrderDetail[]> {
  const rows = (await meRequest<ApiOrder[]>("/orders?limit=200")) ?? [];
  return Promise.all(rows.map((o) => withTotals(toOrder(o, new Map()), o.grandTotal)));
}

export async function getOrder(invoice: string): Promise<OrderDetail | undefined> {
  const rows = (await meRequest<ApiOrder[]>("/orders?limit=200")) ?? [];
  const found = rows.find((o) => o.orderNumber === invoice);
  if (!found) return undefined;
  const detail = await meRequest<ApiOrder>(`/orders/${found.id}`);
  if (!detail) return undefined;
  return { ...(await withTotals(toOrder(detail, await methodsById()), detail.grandTotal)), paymentUrl: detail.paymentPage?.redirectUrl ?? null };
}

// Voucher pelanggan belum punya endpoint; masih data contoh lokal.
export async function listVouchers() {
  return vouchers;
}
