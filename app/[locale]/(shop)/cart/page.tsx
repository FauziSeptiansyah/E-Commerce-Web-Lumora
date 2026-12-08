import { Container } from "@/components/ui";
import { getTranslations } from "next-intl/server";
import { Breadcrumb } from "@/components/common/breadcrumb";
import { PageTitle } from "@/components/common/page-title";
import { CartView } from "@/features/cart/components/cart-view";
import { listProducts } from "@/features/catalog/services/catalog-service";
import { initPage, type LocaleParams } from "@/lib/page";

export default async function CartPage(props: LocaleParams) {
  await initPage(props);
  const t = await getTranslations("cart");
  return (
    <Container>
      <Breadcrumb items={[{ label: t("title") }]} />
      <PageTitle>{t("title")}</PageTitle>
      <CartView products={await listProducts()} />
    </Container>
  );
}
