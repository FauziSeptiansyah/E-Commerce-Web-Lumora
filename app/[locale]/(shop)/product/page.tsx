import { Container, EmptyState } from "@/components/ui";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Breadcrumb } from "@/components/common/breadcrumb";
import { PageTitle } from "@/components/common/page-title";
import { listProducts } from "@/features/catalog/services/catalog-service";
import { CatalogToolbar } from "@/features/catalog/components/catalog-toolbar";
import { ProductGrid } from "@/features/catalog/components/product-grid";
import { toSortKey } from "@/features/catalog/utils/sort";
import { initPage, type LocaleParams } from "@/lib/page";

type Props = LocaleParams & { searchParams: Promise<Record<string, string | string[] | undefined>> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await initPage({ params });
  return { title: (await getTranslations({ locale, namespace: "catalog" }))("title") };
}

export default async function ProductListPage({ params, searchParams }: Props) {
  await initPage({ params });
  const t = await getTranslations("catalog");
  const query = await searchParams;
  const category = query.category === "men" || query.category === "women" ? query.category : undefined;
  const inStock = query.inStock === "1";
  const sort = toSortKey(query.sort);
  const q = typeof query.q === "string" ? query.q.trim().slice(0, 80) : undefined;
  const products = await listProducts({ category, inStock, sort, q });
  const title = q ? t("searchTitle", { query: q }) : category ? t(category) : t("title");

  return (
    <Container>
      <Breadcrumb items={[{ label: title }]} />
      <PageTitle>{title}</PageTitle>
      <CatalogToolbar q={q} category={category} inStock={inStock} sort={sort} count={products.length} />
      {products.length > 0 ? <ProductGrid products={products} priorityCount={2} /> : <EmptyState title={t("empty")} />}
    </Container>
  );
}
