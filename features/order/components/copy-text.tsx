"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";

/** Teks yang bisa disalin dengan satu ketukan, mis. nomor resi. */
export function CopyText({ value }: { value: string }) {
  const t = useTranslations("order");
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Peramban menolak akses papan klip; teks tetap bisa diblok dan disalin manual.
    }
  };
  return (
    <span className="inline-flex flex-wrap items-center gap-3">
      <span className="font-mono tracking-wide">{value}</span>
      <button type="button" onClick={copy} className="min-h-11 text-xs underline underline-offset-4 hover:text-accent" aria-live="polite">
        {copied ? t("copied") : t("copy")}
      </button>
    </span>
  );
}
