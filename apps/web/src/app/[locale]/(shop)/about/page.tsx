import { Container } from "@lumora/ui";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import store1 from "@/assets/images/stores/store-1.webp";
import store2 from "@/assets/images/stores/store-2.webp";
import { Breadcrumb } from "@/components/common/breadcrumb";
import { PageTitle } from "@/components/common/page-title";
import { initPage, type LocaleParams } from "@/lib/page";

export default async function AboutPage(props: LocaleParams) {
  await initPage(props);
  const t = await getTranslations("about");
  return (
    <Container>
      <Breadcrumb items={[{ label: t("title") }]} />
      <PageTitle>{t("title")}</PageTitle>
      <div className="grid items-center gap-8 md:grid-cols-2">
        <div className="space-y-4 leading-relaxed text-muted">
          {(["p1", "p2", "p3", "p4"] as const).map((key) => <p key={key}>{t(key)}</p>)}
        </div>
        <Image src={store1} alt="" sizes="(min-width: 768px) 50vw, 100vw" className="h-auto w-full" />
        <Image src={store2} alt="" sizes="(min-width: 768px) 50vw, 100vw" className="h-auto w-full" />
        <p className="text-center font-serif text-3xl md:text-5xl">{t("tagline")}</p>
      </div>
    </Container>
  );
}
