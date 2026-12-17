import { Card } from "@/components/ui";
import { getTranslations } from "next-intl/server";
import type * as C from "@/types/contract";
import { formatDate, formatRupiah } from "@/lib/format";
import { getProfile } from "@/lib/customer";
import { initPage, type LocaleParams } from "@/lib/page";
import { meRequest } from "@/lib/session";

// Voucher yang bisa dipakai (/v1/me/vouchers; bila backend belum menyediakan, bagian ini kosong), saldo dan riwayat kredit toko (/v1/me/store-credit). Kode voucher dimasukkan saat checkout dan diperiksa server.
export default async function VoucherPage(props: LocaleParams) {
  const { locale } = await initPage(props);
  const t = await getTranslations("voucher");
  const [profile, history, vouchers] = await Promise.all([getProfile(), meRequest<C.StoreCreditTransaction[]>("/store-credit?limit=50"), meRequest<C.Voucher[]>("/vouchers").catch(() => null)]);
  return (
    <>
      <h1 className="mb-6 font-serif text-3xl !font-extralight uppercase md:mb-8 md:text-5xl">{t("title")}</h1>
      <h2 className="mb-3 font-serif text-xl">{t("available")}</h2>
      {(vouchers ?? []).length === 0 ? <p className="mb-8 text-sm text-muted">{t("noneAvailable")}</p> : (
        <ul className="mb-8 grid gap-3 sm:grid-cols-2">
          {vouchers!.map((v) => (
            <li key={v.id}>
              <Card className="space-y-1 text-sm">
                <p className="font-mono text-base font-semibold">{v.code}</p>
                <p>{v.title[locale]}</p>
                <p className="text-accent">
                  {v.discountType === "percent" ? t("percentOff", { value: v.value }) : v.discountType === "amount" ? t("amountOff", { amount: formatRupiah(v.value) }) : t("shippingOff", { amount: formatRupiah(v.value) })}
                </p>
                {v.minSpend > 0 && <p className="text-xs text-muted">{t("minSpend", { amount: formatRupiah(v.minSpend) })}</p>}
                <p className="text-xs text-muted">{t("useBy", { date: formatDate(v.endsAt, locale) })}</p>
              </Card>
            </li>
          ))}
        </ul>
      )}
      <Card className="mb-6 space-y-1">
        <p className="text-xs text-muted">{t("creditBalance")}</p>
        <p className="font-serif text-4xl">{formatRupiah(profile?.storeCreditBalance ?? 0)}</p>
        <p className="text-xs text-muted">{t("codeAtCheckout")}</p>
      </Card>
      {(history ?? []).length === 0 ? <p className="text-sm text-muted">{t("noCredit")}</p> : (
        <ul className="divide-y divide-line border-y border-line">
          {history!.map((row) => (
            <li key={row.id} className="flex justify-between gap-4 py-3 text-sm">
              <span>{t(`reason.${row.reason}`)} · <span className="text-muted">{formatDate(row.createdAt, locale)}</span></span>
              <span className={row.amount < 0 ? "text-danger" : ""}>{row.amount > 0 ? "+" : "−"}{formatRupiah(Math.abs(row.amount))}</span>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
