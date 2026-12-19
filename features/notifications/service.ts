import type * as C from "@/types/contract";
import { API_URL } from "@/lib/api";
import { getToken, meRequest } from "@/lib/session";

export type AppNotification = {
  id: string;
  title: string;
  body: string;
  data: { type?: string; orderId?: string; campaignId?: string; flashSaleId?: string; voucherId?: string };
  createdAt: string;
  readAt: string | null;
};

/** Notifikasi pelanggan (GET /v1/me/notifications). Mengembalikan daftar, jumlah belum dibaca, dan peta id pesanan → nomor pesanan. */
export async function getNotifications(): Promise<{ items: AppNotification[]; unread: number; invoices: Map<string, string> }> {
  const token = await getToken();
  if (!token) return { items: [], unread: 0, invoices: new Map() };
  let items: AppNotification[] = [];
  let unread = 0;
  try {
    const response = await fetch(`${API_URL}/v1/me/notifications?limit=50`, { headers: { Authorization: `Bearer ${token}` }, cache: "no-store" });
    if (response.ok) {
      const body = (await response.json()) as { data: AppNotification[]; unread: number };
      items = body.data;
      unread = body.unread;
    }
  } catch {
    // API tidak terjangkau: tampilkan daftar kosong.
  }
  const orders = items.some((n) => n.data.type === "order") ? ((await meRequest<C.Order[]>("/orders?limit=200").catch(() => null)) ?? []) : [];
  return { items, unread, invoices: new Map(orders.map((o) => [o.id, o.orderNumber])) };
}

/** Hanya jumlah belum dibaca, untuk lencana di menu akun. */
export async function getUnreadCount() {
  const token = await getToken();
  if (!token) return 0;
  try {
    const response = await fetch(`${API_URL}/v1/me/notifications?limit=1`, { headers: { Authorization: `Bearer ${token}` }, cache: "no-store" });
    return response.ok ? ((await response.json()) as { unread: number }).unread : 0;
  } catch {
    return 0;
  }
}
