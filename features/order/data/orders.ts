import type { Order, OrderStatus, Voucher } from "@/types";
import type * as C from "@/data/contract/types";
import { contract, demoCustomer } from "@/data/contract";

// Status kontrak (snake_case, 7 nilai) → status web.
const STATUS: Record<C.OrderStatus, OrderStatus> = {
  pending_payment: "awaitingPayment",
  packed: "packed",
  shipped: "shipping",
  completed: "completed",
  cancelled: "cancelled",
  return_requested: "returnRequested",
  refunded: "refunded",
};

const methods = new Map(contract.shippingMethods.map((m) => [m.id, m]));

// Pesanan milik pelanggan demo, terbaru dulu. Harga memakai salinan saat transaksi (orderItems).
export const orders: Order[] = contract.orders
  .filter((o) => o.customerId === demoCustomer.id)
  .sort((a, b) => b.placedAt.localeCompare(a.placedAt))
  .map((o) => {
    const shipment = contract.shipments.find((s) => s.orderId === o.id);
    const method = shipment && methods.get(shipment.methodId);
    return {
      invoice: o.orderNumber,
      status: STATUS[o.status],
      createdAt: o.placedAt,
      lines: contract.orderItems
        .filter((i) => i.orderId === o.id)
        .map((i) => ({ productId: i.productId, size: i.size, quantity: i.quantity, unitPrice: i.finalUnitPrice })),
      shippingCost: o.shippingFee,
      discount: o.voucherDiscount + o.memberDiscount + o.shippingDiscount,
      courier: method ? `${method.courierName} ${method.serviceName.toUpperCase()}` : "",
      trackingNumber: shipment?.trackingNumber ?? null,
      recipient: { address: [o.shippingAddress.street, o.shippingAddress.city, o.shippingAddress.province, o.shippingAddress.postalCode].join(", "), phone: o.shippingAddress.phone },
    };
  });

// Web hanya menampilkan voucher persen. Voucher nominal/ongkir belum punya tampilan.
export const vouchers: Voucher[] = contract.vouchers
  .filter((v) => v.isActive && v.discountType === "percent" && Date.parse(v.endsAt) > Date.now())
  .map((v) => ({ code: v.code, percentOff: v.value, validUntil: v.endsAt.slice(0, 10), title: v.title }));
