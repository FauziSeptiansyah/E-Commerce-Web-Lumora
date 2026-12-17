import { getTranslations } from "next-intl/server";
import type * as C from "@/types/contract";
import { listProducts } from "@/features/catalog/services/catalog-service";
import { CheckoutView } from "@/features/order/components/checkout-view";
import { apiGet } from "@/lib/api";
import { initPage, type LocaleParams } from "@/lib/page";
import { getToken, meRequest } from "@/lib/session";

export default async function CheckoutPage(props: LocaleParams) {
  await initPage(props);
  const t = await getTranslations("checkout");
  const hasToken = Boolean(await getToken());
  const signedIn = hasToken;
  const [products, addresses, shippingMethods, paymentMethods] = await Promise.all([
    listProducts(),
    signedIn ? meRequest<C.CustomerAddress[]>("/addresses") : null,
    apiGet<C.ShippingMethod[]>("shipping-methods"),
    apiGet<C.PaymentMethod[]>("payment-methods"),
  ]);
  return (
    <div className="mx-auto max-w-6xl">
      <h1 className="mb-8 font-serif text-4xl !font-extralight uppercase md:text-6xl">{t("title")}</h1>
      <CheckoutView products={products} signedIn={signedIn && addresses !== null} expired={hasToken && addresses === null} addresses={addresses ?? []} shippingMethods={shippingMethods} paymentMethods={paymentMethods} />
    </div>
  );
}
