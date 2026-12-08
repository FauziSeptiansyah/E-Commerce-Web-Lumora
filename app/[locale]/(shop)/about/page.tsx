import { Container } from "@/components/ui";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import banner from "@/assets/images/banners/quote.webp";
import store1 from "@/assets/images/stores/store-1.webp";
import store2 from "@/assets/images/stores/store-2.webp";
import { Breadcrumb } from "@/components/common/breadcrumb";
import { PageTitle } from "@/components/common/page-title";
import { initPage, type LocaleParams } from "@/lib/page";

export default async function AboutPage(props: LocaleParams) {
  await initPage(props);
  const t = await getTranslations("about");
  return (
    <Container className="pb-16 md:pb-28">
      <Breadcrumb items={[{ label: t("title") }]} />
      <PageTitle>{t("title")}</PageTitle>
      <div className="relative aspect-[4/3] overflow-hidden rounded-3xl md:aspect-[21/9]">
        <Image src={banner} alt="" fill priority sizes="100vw" className="object-cover" />
      </div>
      <div className="grid gap-8 py-12 md:grid-cols-[1fr_1.4fr] md:gap-20 md:py-24">
        <p className="font-serif text-3xl leading-tight md:text-5xl">{t("tagline")}</p>
        <div className="gap-10 leading-relaxed text-muted md:columns-2">
          {(["p1", "p2", "p3", "p4"] as const).map((key) => <p key={key} className="mb-4">{t(key)}</p>)}
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 md:gap-5">
        {[store1, store2].map((image) => (
          <div key={image.src} className="relative aspect-[4/3] overflow-hidden rounded-3xl">
            <Image src={image} alt="" fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover" />
          </div>
        ))}
      </div>
    </Container>
  );
}
