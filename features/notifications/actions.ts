"use server";

import { API_URL } from "@/lib/api";
import { getToken, meRequest } from "@/lib/session";
import type { FormState } from "@/features/auth/actions";

/** Tandai semua notifikasi terbaca (POST /v1/me/notifications/read). */
export async function markNotificationsRead() {
  const token = await getToken();
  if (!token) return;
  await fetch(`${API_URL}/v1/me/notifications/read`, { method: "POST", headers: { Authorization: `Bearer ${token}` }, cache: "no-store" }).catch(() => undefined);
}

/** Saklar terima promo: PATCH /v1/me {marketingOptIn}. Kabar pesanan tetap dikirim. */
export async function updatePromoOptIn(_: FormState, form: FormData): Promise<FormState> {
  try {
    const result = await meRequest("", { method: "PATCH", body: { marketingOptIn: form.get("marketingOptIn") === "on" } });
    if (!result) return { error: "Sesi berakhir. Silakan masuk lagi." };
  } catch {
    return { error: "Gagal menyimpan." };
  }
  return { error: "", ok: true };
}
