import { Container } from "@lumora/ui";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/common/breadcrumb";
import { PageTitle } from "@/components/common/page-title";
import { getCampaign, listCampaigns } from "@/features/content/services/content-service";
import { formatDate } from "@/lib/format";
import { initPage, type LocaleParams } from "@/lib/page";

export async function generateStaticParams() {
  return (await listCampaigns()).map(({ slug }) => ({ slug }));
}

export default async function CampaignPage(props: LocaleParams<{ slug: string }>) {
  const { slug, locale } = await initPage(props);
  const campaign = await getCampaign(slug);
  if (!campaign) notFound();
  const t = await getTranslations("editorial");

  return (
    <Container className="max-w-5xl">
      <Breadcrumb items={[{ label: t("campaign"), href: "/campaign" }, { label: campaign.title }]} />
      <PageTitle>{campaign.title}</PageTitle>
      <p className="mb-2 text-xs text-muted">{formatDate(campaign.publishedAt, locale)}</p>
      <p className="mb-8 max-w-2xl text-muted">{campaign.summary[locale]}</p>
      <Image src={campaign.image} alt={campaign.title} priority sizes="(min-width: 1024px) 1000px, 100vw" className="h-auto w-full" />
    </Container>
  );
}
