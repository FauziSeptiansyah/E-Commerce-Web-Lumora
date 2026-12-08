import { getTranslations } from "next-intl/server";
import { listOrders } from "@/features/order/services/order-service";
import { OrderList } from "@/features/order/components/order-list";
import { initPage, type LocaleParams } from "@/lib/page";

export default async function OrderStatusPage(props: LocaleParams) {
  await initPage(props);
  const t = await getTranslations("order");
  return (
    <>
      <h1 className="mb-6 font-serif text-3xl !font-extralight uppercase md:mb-8 md:text-5xl">{t("title")}</h1>
      <OrderList orders={await listOrders()} />
    </>
  );
}
