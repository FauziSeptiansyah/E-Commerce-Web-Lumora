import { headers } from "next/headers";
import { routing } from "@/i18n/routing";
import { getToken } from "@/lib/session";

const localePrefix = new RegExp(`^/(${routing.locales.join("|")})(?=/|$)`);

/** Tujuan setelah masuk: hanya alamat di situs ini (diawali satu "/", tanpa host). Selain itu null. */
export const safeNext = (value: unknown) => (typeof value === "string" && /^\/(?!\/)[^\\\s]*$/.test(value) ? value : null);

/**
 * Alamat halaman masuk untuk pelanggan yang belum atau tidak lagi sah, lengkap dengan halaman asal.
 * Bila token masih tersimpan tapi ditolak server, sesinya berakhir: halaman masuk menampilkan pesannya.
 */
export async function signInHref() {
  const path = ((await headers()).get("x-pathname") ?? "").replace(localePrefix, "") || "/";
  const next = safeNext(path);
  const expired = Boolean(await getToken());
  return {
    pathname: "/sign-in" as const,
    query: { ...(expired ? { expired: "1" } : {}), ...(next && next !== "/" ? { next } : {}) },
  };
}
