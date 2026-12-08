import { getTranslations } from "next-intl/server";
import { listProducts } from "@/features/catalog/services/catalog-service";
import { CheckoutView } from "@/features/order/components/checkout-view";
import { initPage, type LocaleParams } from "@/lib/page";

export default async function CheckoutPage(props: LocaleParams) {
  await initPage(props);
  const t = await getTranslations("checkout");
  return (
    <div className="mx-auto max-w-6xl">
      <h1 className="mb-8 font-serif text-4xl !font-extralight uppercase md:text-6xl">{t("title")}</h1>
      <CheckoutView products={await listProducts()} />
    </div>
  );
}
