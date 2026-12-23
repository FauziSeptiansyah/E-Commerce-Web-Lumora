import type { Locale } from "@/types";

const tags: Record<Locale, string> = { id: "id-ID", en: "en-GB" };

const rupiah = new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 });
export const formatRupiah = (amount: number) => rupiah.format(amount);

export const formatDate = (iso: string, locale: Locale) =>
  new Intl.DateTimeFormat(tags[locale], { dateStyle: "long", timeZone: "Asia/Jakarta" }).format(new Date(iso));

export const formatDateTime = (iso: string, locale: Locale) =>
  `${new Intl.DateTimeFormat(tags[locale], { dateStyle: "long", timeStyle: "short", timeZone: "Asia/Jakarta" }).format(new Date(iso))} WIB`;
