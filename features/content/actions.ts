"use server";

import { API_URL } from "@/lib/api";

/** Daftar newsletter (POST /v1/newsletter). Mengembalikan pesan galat, atau "" bila berhasil. */
export async function subscribe(email: string): Promise<string> {
  try {
    const response = await fetch(`${API_URL}/v1/newsletter`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email: email.trim() }),
      cache: "no-store",
    });
    if (response.ok) return "";
    const body = (await response.json().catch(() => null)) as { error?: { message?: string } } | null;
    return body?.error?.message ?? `Gagal (${response.status}).`;
  } catch {
    return "API tidak bisa dihubungi.";
  }
}
