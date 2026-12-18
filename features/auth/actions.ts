"use server";

import { getLocale } from "next-intl/server";
import { redirect } from "@/i18n/navigation";
import { API_URL, ApiError } from "@/lib/api";
import { clearToken, getToken, meRequest, setToken } from "@/lib/session";
import { safeNext } from "@/lib/sign-in";

export type FormState = { error: string; ok?: boolean; message?: string };

const text = (form: FormData, name: string) => String(form.get(name) ?? "").trim();

async function authenticate(path: "login" | "register", payload: Record<string, unknown>, remember: boolean, next?: string | null): Promise<FormState> {
  let response: Response;
  try {
    response = await fetch(`${API_URL}/v1/auth/${path}`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
      cache: "no-store",
    });
  } catch {
    return { error: "API tidak bisa dihubungi. Pastikan backend berjalan." };
  }
  const body = (await response.json().catch(() => null)) as { data?: { token: string; expiresAt: string }; error?: { message?: string } } | null;
  if (!response.ok || !body?.data) {
    const message =
      response.status === 401 ? "Email atau kata sandi salah."
      : response.status === 429 ? "Terlalu banyak percobaan. Coba lagi beberapa menit lagi."
      : body?.error?.message ?? `Gagal (${response.status}).`;
    return { error: message };
  }
  await setToken(body.data.token, body.data.expiresAt, remember);
  // Kembali ke halaman yang meminta masuk (mis. checkout); tanpa itu, ke akun.
  redirect({ href: next ?? "/account", locale: await getLocale() });
  return { error: "" };
}

export async function signIn(_: FormState, form: FormData): Promise<FormState> {
  return authenticate("login", { email: text(form, "email"), password: String(form.get("password") ?? "") }, true, safeNext(form.get("next")));
}

export async function signUp(_: FormState, form: FormData): Promise<FormState> {
  const password = String(form.get("password") ?? "");
  if (password !== String(form.get("confirmPassword") ?? "")) return { error: "Kata sandi tidak sama." };
  return authenticate("register", {
    email: text(form, "email"),
    password,
    firstName: text(form, "firstName"),
    lastName: text(form, "lastName"),
    phone: text(form, "phone"),
    birthDate: text(form, "birthDate") || null,
    marketingOptIn: false,
  }, true);
}

export async function signOut() {
  await clearToken();
  redirect({ href: "/sign-in", locale: await getLocale() });
}

export async function updateProfile(_: FormState, form: FormData): Promise<FormState> {
  try {
    const result = await meRequest("", {
      method: "PATCH",
      body: { firstName: text(form, "firstName"), lastName: text(form, "lastName"), phone: text(form, "phone"), birthDate: text(form, "birthDate") || null },
    });
    if (!result) return { error: "Sesi berakhir. Silakan masuk lagi." };
  } catch (error) {
    return { error: error instanceof ApiError ? error.message : "Gagal menyimpan." };
  }
  return { error: "", ok: true };
}

/** Ubah kata sandi saat sudah masuk: PUT /v1/me/password (204 bila berhasil). */
export async function changePassword(_: FormState, form: FormData): Promise<FormState> {
  const currentPassword = String(form.get("currentPassword") ?? "");
  const newPassword = String(form.get("newPassword") ?? "");
  if (newPassword !== String(form.get("confirmPassword") ?? "")) return { error: "Kata sandi tidak sama." };
  if (newPassword.length < 8) return { error: "Kata sandi baru minimal 8 karakter." };
  const token = await getToken();
  if (!token) return { error: "Sesi berakhir. Silakan masuk lagi." };
  let response: Response;
  try {
    response = await fetch(`${API_URL}/v1/me/password`, {
      method: "PUT",
      headers: { Authorization: `Bearer ${token}`, "content-type": "application/json" },
      body: JSON.stringify({ currentPassword, newPassword }),
      cache: "no-store",
    });
  } catch {
    return { error: "API tidak bisa dihubungi. Pastikan backend berjalan." };
  }
  if (response.status === 204) return { error: "", message: "Kata sandi diperbarui." };
  if (response.status === 401) return { error: "Sesi berakhir. Silakan masuk lagi." };
  if (response.status === 429) return { error: "Terlalu banyak percobaan. Coba lagi beberapa menit lagi." };
  const body = (await response.json().catch(() => null)) as { error?: { message?: string } } | null;
  return { error: body?.error?.message ?? `Gagal (${response.status}).` };
}

/** Pesan galat untuk jawaban endpoint lupa kata sandi. */
function resetError(status: number, message?: string) {
  if (status === 503) return "Pengiriman email belum aktif. Hubungi toko.";
  if (status === 429) return "Terlalu banyak percobaan. Coba lagi beberapa menit lagi.";
  if (status === 422) return message ?? "Data tidak valid.";
  return message ?? `Gagal (${status}).`;
}

async function postAuth(path: string, payload: Record<string, unknown>): Promise<{ ok: true } | { ok: false; error: string }> {
  let response: Response;
  try {
    response = await fetch(`${API_URL}/v1/auth/${path}`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
      cache: "no-store",
    });
  } catch {
    return { ok: false, error: "API tidak bisa dihubungi. Pastikan backend berjalan." };
  }
  if (response.ok) return { ok: true };
  const body = (await response.json().catch(() => null)) as { error?: { message?: string } } | null;
  return { ok: false, error: resetError(response.status, body?.error?.message) };
}

/** Langkah 1: kirim kode 6 digit ke email. Jawaban server sama untuk email terdaftar maupun tidak. */
export async function requestPasswordReset(_: FormState, form: FormData): Promise<FormState> {
  const email = text(form, "email").toLowerCase();
  const result = await postAuth("forgot-password", { email });
  if (!result.ok) return { error: result.error };
  redirect({ href: { pathname: "/new-password", query: { email } }, locale: await getLocale() });
  return { error: "" };
}

/** Kirim ulang kode dari halaman kata sandi baru (server menunggu 1 menit antar pengiriman). */
export async function resendResetCode(_: FormState, form: FormData): Promise<FormState> {
  const result = await postAuth("forgot-password", { email: text(form, "email").toLowerCase() });
  return result.ok ? { error: "", message: "Bila akun terdaftar, kode baru dikirim. Tunggu 1 menit sebelum meminta lagi." } : { error: result.error };
}

/** Langkah 2: tukar kode dengan kata sandi baru, lalu kembali ke halaman masuk. */
export async function resetPassword(_: FormState, form: FormData): Promise<FormState> {
  const newPassword = String(form.get("password") ?? "");
  if (newPassword !== String(form.get("confirmPassword") ?? "")) return { error: "Kata sandi tidak sama." };
  const code = text(form, "code");
  if (!/^\d{6}$/.test(code)) return { error: "Kode terdiri dari 6 digit." };
  const result = await postAuth("reset-password", { email: text(form, "email").toLowerCase(), code, newPassword });
  if (!result.ok) return { error: result.error };
  redirect({ href: { pathname: "/sign-in", query: { reset: "1" } }, locale: await getLocale() });
  return { error: "" };
}
