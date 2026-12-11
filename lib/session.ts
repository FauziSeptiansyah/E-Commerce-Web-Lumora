// Sesi pelanggan: token dari backend disimpan di cookie httpOnly, tidak terbaca JavaScript di browser.
import { cookies } from "next/headers";
import { API_URL, ApiError } from "@/lib/api";

export const TOKEN_COOKIE = "lumora_token";

export async function getToken() {
  return (await cookies()).get(TOKEN_COOKIE)?.value;
}

export async function setToken(token: string, expiresAt: string, remember: boolean) {
  (await cookies()).set(TOKEN_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: remember ? Math.max(0, Math.floor((Date.parse(expiresAt) - Date.now()) / 1000)) : undefined,
  });
}

export async function clearToken() {
  (await cookies()).delete(TOKEN_COOKIE);
}

/** Panggilan ke /v1/me/* atas nama pelanggan. Mengembalikan null bila belum masuk atau token ditolak. */
export async function meRequest<T>(path: string, init: { method?: string; body?: unknown } = {}): Promise<T | null> {
  const token = await getToken();
  if (!token) return null;
  let response: Response;
  try {
    response = await fetch(`${API_URL}/v1/me${path}`, {
      method: init.method ?? "GET",
      headers: { Authorization: `Bearer ${token}`, ...(init.body === undefined ? {} : { "content-type": "application/json" }) },
      body: init.body === undefined ? undefined : JSON.stringify(init.body),
      cache: "no-store",
    });
  } catch {
    throw new ApiError(`API tidak bisa dihubungi di ${API_URL}.`, 0);
  }
  if (response.status === 401) return null;
  const body = (await response.json().catch(() => null)) as { data?: T; error?: { message?: string } } | null;
  if (!response.ok) throw new ApiError(body?.error?.message ?? `API menjawab ${response.status}.`, response.status);
  return body?.data ?? null;
}
