import { Container } from "@/components/ui";
import { getTranslations } from "next-intl/server";
import { Breadcrumb } from "@/components/common/breadcrumb";
import { EditorialGrid } from "@/features/content/components/editorial-grid";
import { PageTitle } from "@/components/common/page-title";
import { listCampaigns } from "@/features/content/services/content-service";
import { initPage, type LocaleParams } from "@/lib/page";

export default async function Page(props: LocaleParams) {
  await initPage(props);
  const t = await getTranslations("editorial");
  return (
    <Container>
      <Breadcrumb items={[{ label: t("campaign") }]} />
      <PageTitle>{t("campaign")}</PageTitle>
      <EditorialGrid items={await listCampaigns()} hrefBase="/campaign" />
    </Container>
  );
}
