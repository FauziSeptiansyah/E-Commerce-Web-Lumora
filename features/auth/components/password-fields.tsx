"use client";

import { Input } from "@/components/ui";
import { useTranslations } from "next-intl";

export function PasswordFields() {
  const t = useTranslations("form");
  return (
    <>
      <Input label={t("password")} hint={t("passwordHint")} name="password" type="password" autoComplete="new-password" minLength={8} required />
      <Input label={t("confirmPassword")} name="confirmPassword" type="password" autoComplete="new-password" minLength={8} required />
    </>
  );
}
