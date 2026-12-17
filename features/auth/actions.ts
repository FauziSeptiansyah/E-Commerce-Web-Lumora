"use server";

import { getLocale } from "next-intl/server";
import { redirect } from "@/i18n/navigation";
import { API_URL, ApiError } from "@/lib/api";
import { clearToken, meRequest, setToken } from "@/lib/session";
import { safeNext } from "@/lib/sign-in";

export type FormState = { error: string; ok?: boolean };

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
