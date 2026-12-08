"use client";

import { Button, Input } from "@/components/ui";
import { useTranslations } from "next-intl";
import { useState } from "react";

export function VoucherForm() {
  const t = useTranslations("voucher");
  const [sent, setSent] = useState(false);
  return (
    <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-2">
      <div className="flex items-end gap-2">
        <div className="min-w-0 flex-1">
          <Input label={t("code")} name="voucher" required placeholder={t("placeholder")} onChange={() => setSent(false)} />
        </div>
        <Button type="submit" variant="outline" className="h-12">{t("apply")}</Button>
      </div>
      <p role="status" className="text-xs text-muted">{sent ? t("unavailable") : ""}</p>
    </form>
  );
}
