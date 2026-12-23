"use server";

import { apiGet, ApiError } from "@/lib/api";
import { meRequest } from "@/lib/session";
import type * as C from "@/types/contract";

export type CheckoutInput = {
  lines: { productId: string; size: string; quantity: number }[];
  addressId: string;
  shippingMethodId: string;
  voucherCode: string;
  paymentMethod: string;
  note?: string;
};

export type Quote = {
  itemsSubtotal: number; voucherDiscount: number; memberDiscount: number; shippingFee: number; shippingDiscount: number; grandTotal: number;
  /** Perkiraan lama kirim dari kurir, mis. "2-3"; kosong bila backend memakai tarif toko. */
  shippingEtdDays?: string;
  /** "biteship" = tarif kurir; "store" = tarif zona toko (cadangan bila Biteship tidak bisa dipakai). */
  shippingSource?: "biteship" | "store";
};

export type CheckoutResult =
  | { ok: true; quote?: Quote; invoice?: string; paymentUrl?: string | null }
  | { ok: false; error: string };

/** Mengubah (produk, ukuran) di keranjang menjadi id varian yang dipakai backend. */
async function toItems(lines: CheckoutInput["lines"]) {
  const products = await apiGet<{ id: string; variants: { id: string; size: string }[] }[]>("products?limit=200", 0);
  return lines.map((l) => {
    const variant = products.find((p) => p.id === l.productId)?.variants.find((v) => v.size === l.size);
    if (!variant) throw new ApiError("Ada barang yang sudah tidak tersedia.", 400);
    return { variantId: variant.id, quantity: l.quantity };
  });
}

async function body(input: CheckoutInput) {
  return {
    items: await toItems(input.lines),
    addressId: input.addressId,
    shippingMethodId: input.shippingMethodId,
    voucherCode: input.voucherCode.trim(),
    paymentMethod: input.paymentMethod,
    customerNote: input.note?.trim() || null,
  };
}

const fail = (error: unknown): CheckoutResult => ({ ok: false, error: error instanceof ApiError ? error.message : "Terjadi kesalahan. Coba lagi." });

/** Hitung ulang total di server (diskon member, voucher, ongkir). */
export async function quoteOrder(input: CheckoutInput): Promise<CheckoutResult> {
  try {
    const quote = await meRequest<Quote>("/checkout/quote", { method: "POST", body: await body(input) });
    return quote ? { ok: true, quote } : { ok: false, error: "Sesi berakhir. Silakan masuk lagi." };
  } catch (error) {
    return fail(error);
  }
}

/** Ongkir tiap layanan ke alamat ini; "unavailable" bila kurir tidak melayani provinsinya. */
export type ShippingAvailability = Record<string, { fee: number; etdDays?: string } | "unavailable" | "unknown">;

export async function quoteShipping(input: Omit<CheckoutInput, "shippingMethodId">, methodIds: string[]): Promise<ShippingAvailability> {
  try {
    const base = await body({ ...input, shippingMethodId: "" });
    const entries = await Promise.all(methodIds.map(async (id) => {
      try {
        const quote = await meRequest<Quote>("/checkout/quote", { method: "POST", body: { ...base, shippingMethodId: id } });
        return [id, quote ? { fee: quote.shippingFee, etdDays: quote.shippingEtdDays } : "unknown"] as const;
      } catch (error) {
        // Pesan backend: "layanan kurir tidak tersedia untuk provinsi ...". Galat lain (stok, voucher) bukan soal kurir.
        return [id, error instanceof ApiError && /kurir/i.test(error.message) ? "unavailable" : "unknown"] as const;
      }
    }));
    return Object.fromEntries(entries);
  } catch {
    return Object.fromEntries(methodIds.map((id) => [id, "unknown" as const]));
  }
}

export async function placeOrder(input: CheckoutInput): Promise<CheckoutResult> {
  try {
    const order = await meRequest<C.Order & { paymentPage?: { redirectUrl?: string } | null }>("/orders", { method: "POST", body: await body(input) });
    if (!order) return { ok: false, error: "Sesi berakhir. Silakan masuk lagi." };
    return { ok: true, invoice: order.orderNumber, paymentUrl: order.paymentPage?.redirectUrl ?? null };
  } catch (error) {
    return fail(error);
  }
}
