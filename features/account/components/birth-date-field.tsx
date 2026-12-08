"use client";

import { Input } from "@/components/ui";
import { useTranslations } from "next-intl";
import { useState } from "react";

const MINIMUM_AGE = 17;

export function BirthDateField() {
  const t = useTranslations("form");
  const [max] = useState(() => {
    const date = new Date();
    date.setFullYear(date.getFullYear() - MINIMUM_AGE);
    return date.toISOString().slice(0, 10);
  });
  return <Input label={t("birthDate")} hint={t("ageHint", { age: MINIMUM_AGE })} name="birthDate" type="date" max={max} autoComplete="bday" suppressHydrationWarning />;
}
