import type { Locale } from "@lumora/types";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";

export type LocaleParams<T extends object = object> = { params: Promise<{ locale: string } & T> };

/** Validates the locale segment and enables static rendering for the page. */
export async function initPage<T extends object>({ params }: LocaleParams<T>) {
  const resolved = await params;
  if (!hasLocale(routing.locales, resolved.locale)) notFound();
  setRequestLocale(resolved.locale);
  return resolved as Awaited<typeof params> & { locale: Locale };
}
