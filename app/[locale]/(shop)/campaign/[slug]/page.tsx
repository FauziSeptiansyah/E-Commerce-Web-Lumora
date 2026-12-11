import { Container } from "@/components/ui";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/common/breadcrumb";
import { PageTitle } from "@/components/common/page-title";
import { getCampaign, listCampaigns } from "@/features/content/services/content-service";
import { formatDate } from "@/lib/format";
import { initPage, type LocaleParams } from "@/lib/page";

export async function generateStaticParams() {
  // Bila backend belum jalan saat build, halaman dibuat saat pertama kali dibuka.
  try {
    return (await listCampaigns()).map(({ slug }) => ({ slug }));
  } catch {
    return [];
  }
}

export default async function CampaignPage(props: LocaleParams<{ slug: string }>) {
  const { slug, locale } = await initPage(props);
  const campaign = await getCampaign(slug);
  if (!campaign) notFound();
  const t = await getTranslations("editorial");

  return (
    <Container className="pb-16 md:pb-28">
      <Breadcrumb items={[{ label: t("campaign"), href: "/campaign" }, { label: campaign.title }]} />
      <div className="grid gap-6 md:grid-cols-2 md:gap-16">
        <div className="md:sticky md:top-28 md:self-start">
          <PageTitle>{campaign.title}</PageTitle>
          <p className="mb-2 text-xs uppercase tracking-[0.14em] text-muted">{formatDate(campaign.publishedAt, locale)}</p>
          <p className="max-w-md text-muted">{campaign.summary[locale]}</p>
        </div>
        <Image src={campaign.image} alt={campaign.title} priority sizes="(min-width: 768px) 45vw, 100vw" className="h-auto w-full rounded-3xl" />
      </div>
    </Container>
  );
}
