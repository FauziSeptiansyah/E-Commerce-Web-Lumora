import type { Order } from "@/types";
import type { OrderDetail } from "@/features/order/types/order";
import { listProducts } from "@/features/catalog/services/catalog-service";
import { finalPrice } from "@/lib/pricing";
import { orders, vouchers } from "@/features/order/data/orders";

export async function listOrders() {
  return Promise.all(orders.map(withTotals));
}

export async function getOrder(invoice: string) {
  const order = orders.find((o) => o.invoice === invoice);
  return order && withTotals(order);
}

export async function listVouchers() {
  return vouchers;
}

async function withTotals(order: Order): Promise<OrderDetail> {
  const products = await listProducts();
  const items = order.lines.flatMap((line) => {
    const product = products.find((p) => p.id === line.productId);
    return product ? [{ ...line, product, total: (line.unitPrice ?? finalPrice(product)) * line.quantity }] : [];
  });
  const subtotal = items.reduce((sum, item) => sum + item.total, 0);
  return { ...order, items, subtotal, total: subtotal + order.shippingCost - order.discount };
}
