import { getTranslations } from "next-intl/server";
import { listVouchers } from "@/features/order/services/order-service";
import { VoucherCard } from "@/features/order/components/voucher-card";
import { initPage, type LocaleParams } from "@/lib/page";

export default async function VoucherPage(props: LocaleParams) {
  await initPage(props);
  const t = await getTranslations("voucher");
  return (
    <>
      <h1 className="mb-6 font-serif text-2xl">{t("title")}</h1>
      <ul className="space-y-4">
        {(await listVouchers()).map((voucher) => <li key={voucher.code}><VoucherCard voucher={voucher} /></li>)}
      </ul>
    </>
  );
}
