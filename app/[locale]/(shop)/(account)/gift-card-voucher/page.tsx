import { getTranslations } from "next-intl/server";
import { listVouchers } from "@/features/order/services/order-service";
import { VoucherCard } from "@/features/order/components/voucher-card";
import { initPage, type LocaleParams } from "@/lib/page";

export default async function VoucherPage(props: LocaleParams) {
  await initPage(props);
  const t = await getTranslations("voucher");
  return (
    <>
      <h1 className="mb-6 font-serif text-3xl !font-extralight uppercase md:mb-8 md:text-5xl">{t("title")}</h1>
      <ul className="grid gap-4 lg:grid-cols-2">
        {(await listVouchers()).map((voucher) => <li key={voucher.code}><VoucherCard voucher={voucher} /></li>)}
      </ul>
    </>
  );
}
