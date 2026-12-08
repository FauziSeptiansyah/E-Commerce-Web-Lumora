import type { Locale, Voucher } from "@/types";
import { useLocale, useTranslations } from "next-intl";
import { formatDate } from "@/lib/format";

export function VoucherCard({ voucher }: { voucher: Voucher }) {
  const t = useTranslations("voucher");
  const locale: Locale = useLocale();
  return (
    <article className="grid grid-cols-[1fr_auto] overflow-hidden rounded-2xl bg-ink text-canvas">
      <div className="min-w-0 space-y-2 p-4">
        <p className="text-xs opacity-70">{t("useBy", { date: formatDate(voucher.validUntil, locale) })}</p>
        <h2 className="text-sm">{voucher.title[locale]}</h2>
        <code className="inline-block bg-canvas px-2 py-1 text-xs text-ink">{voucher.code}</code>
      </div>
      <div className="flex flex-col items-center justify-center border-l-2 border-dashed border-canvas/50 px-5 text-center">
        <span className="text-xs">{t("upTo")}</span>
        <strong className="font-serif text-3xl">{voucher.percentOff}%</strong>
        <span className="text-xs">{t("off")}</span>
      </div>
    </article>
  );
}
