"use client";

import { Button, Input } from "@/components/ui";
import { useTranslations } from "next-intl";
import { useState } from "react";

export function NewsletterForm() {
  const t = useTranslations("footer");
  const tForm = useTranslations("form");
  const [sent, setSent] = useState(false);
  return (
    <form method="post" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
      <div className="flex gap-2">
        <div className="min-w-0 flex-1"><Input label={t("email")} hideLabel type="email" name="email" required placeholder={t("email")} /></div>
        <Button type="submit" variant="light" className="h-12">{t("subscribe")}</Button>
      </div>
      <p role="status" className="mt-2 min-h-4 text-xs text-canvas/60">{sent ? tForm("demo") : ""}</p>
    </form>
  );
}
