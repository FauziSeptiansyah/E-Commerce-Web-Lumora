"use client";

import { LOCALES } from "@lumora/types";
import { cn } from "@lumora/ui";
import { useLocale, useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { Link, usePathname } from "@/i18n/navigation";

function Options() {
  const t = useTranslations("nav");
  const active = useLocale();
  const pathname = usePathname();
  const query = Object.fromEntries(useSearchParams());
  return (
    <div role="group" aria-label={t("language")} className="flex items-center text-xs font-semibold uppercase">
      {LOCALES.map((locale) => (
        <Link key={locale} href={{ pathname, query }} locale={locale} lang={locale} aria-current={locale === active ? "true" : undefined}
          className={cn("grid h-11 w-9 place-items-center", locale === active ? "underline underline-offset-4" : "text-muted")}>
          {locale}
        </Link>
      ))}
    </div>
  );
}

// useSearchParams needs a Suspense boundary on statically rendered pages.
export function LocaleSwitcher() {
  return <Suspense fallback={<div className="h-11 w-18" />}><Options /></Suspense>;
}
