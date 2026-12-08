import { getTranslations } from "next-intl/server";
import { listProducts } from "@/features/catalog/services/catalog-service";
import { WishlistView } from "@/features/wishlist/components/wishlist-view";
import { initPage, type LocaleParams } from "@/lib/page";

export default async function WishlistPage(props: LocaleParams) {
  await initPage(props);
  const t = await getTranslations("wishlist");
  return (
    <>
      <h1 className="mb-6 font-serif text-3xl !font-extralight uppercase md:mb-8 md:text-5xl">{t("title")}</h1>
      <WishlistView products={await listProducts()} />
    </>
  );
}
