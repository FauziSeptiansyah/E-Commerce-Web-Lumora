"use client";

import { Button, Input } from "@/components/ui";
import { useTranslations } from "next-intl";
import { useState } from "react";

/** Kolom kode voucher. Tanpa `onApply` (di keranjang) hanya tampilan; kode diperiksa server saat checkout. */
export function VoucherForm({ onApply, message }: { onApply?: (code: string) => void; message?: string }) {
  const t = useTranslations("voucher");
  const [sent, setSent] = useState(false);
  return (
    <form onSubmit={(e) => {
      e.preventDefault();
      if (onApply) onApply(String(new FormData(e.currentTarget).get("voucher") ?? ""));
      else setSent(true);
    }} className="space-y-2">
      <div className="flex items-end gap-2">
        <div className="min-w-0 flex-1">
          <Input label={t("code")} name="voucher" required placeholder={t("placeholder")} onChange={() => setSent(false)} />
        </div>
        <Button type="submit" variant="outline" className="h-12">{t("apply")}</Button>
      </div>
      <p role="status" className="text-xs text-muted">{message ?? (sent ? t("unavailable") : "")}</p>
    </form>
  );
}
