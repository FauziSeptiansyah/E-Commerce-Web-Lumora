"use server";

import { revalidatePath } from "next/cache";
import { ApiError } from "@/lib/api";
import { meRequest } from "@/lib/session";
import type { FormState } from "@/features/auth/actions";

const text = (form: FormData, name: string) => String(form.get(name) ?? "").trim();

function addressBody(form: FormData) {
  return {
    label: text(form, "label"), recipientName: text(form, "recipientName"), phone: text(form, "phone"), street: text(form, "street"),
    district: text(form, "district"), city: text(form, "city"), province: text(form, "province"), postalCode: text(form, "postalCode"),
    country: "Indonesia", isDefault: form.get("isDefault") === "on",
  };
}

export async function saveAddress(_: FormState, form: FormData): Promise<FormState> {
  const id = text(form, "id");
  try {
    const result = await meRequest(id ? `/addresses/${id}` : "/addresses", { method: id ? "PUT" : "POST", body: addressBody(form) });
    if (!result) return { error: "Sesi berakhir. Silakan masuk lagi." };
  } catch (error) {
    return { error: error instanceof ApiError ? error.message : "Gagal menyimpan." };
  }
  revalidatePath("/", "layout");
  return { error: "", ok: true };
}

export async function deleteAddress(form: FormData) {
  await meRequest(`/addresses/${text(form, "id")}`, { method: "DELETE" }).catch(() => null);
  revalidatePath("/", "layout");
}

/** Tambah atau hapus wishlist untuk pelanggan yang masuk. */
export async function setWishlist(productId: string, on: boolean): Promise<string[] | null> {
  const result = await meRequest(`/wishlist/${productId}`, { method: on ? "PUT" : "DELETE" }).catch(() => null);
  if (result === null && !on) { /* 204 tidak punya isi */ }
  const rows = await meRequest<{ productId: string }[]>("/wishlist").catch(() => null);
  return rows ? rows.map((r) => r.productId) : null;
}

/** Tulis ulasan untuk satu barang di pesanan yang sudah selesai. */
export async function submitReview(_: FormState, form: FormData): Promise<FormState> {
  try {
    const result = await meRequest("/reviews", { method: "POST", body: { orderItemId: text(form, "orderItemId"), rating: Number(text(form, "rating")), comment: text(form, "comment") } });
    if (!result) return { error: "Sesi berakhir. Silakan masuk lagi." };
  } catch (error) {
    return { error: error instanceof ApiError ? error.message : "Gagal mengirim ulasan." };
  }
  revalidatePath("/", "layout");
  return { error: "", ok: true };
}

/** Buat tiket bantuan, boleh terkait satu pesanan. */
export async function createTicket(_: FormState, form: FormData): Promise<FormState> {
  const orderId = text(form, "orderId");
  try {
    const result = await meRequest("/tickets", { method: "POST", body: { subject: text(form, "subject"), message: text(form, "message"), ...(orderId ? { orderId } : {}) } });
    if (!result) return { error: "Sesi berakhir. Silakan masuk lagi." };
  } catch (error) {
    return { error: error instanceof ApiError ? error.message : "Gagal mengirim tiket." };
  }
  revalidatePath("/", "layout");
  return { error: "", ok: true };
}
