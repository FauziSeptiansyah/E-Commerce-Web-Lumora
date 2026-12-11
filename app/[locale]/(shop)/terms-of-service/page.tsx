import { LegalPage } from "@/features/content/components/legal-page";
import { getPage } from "@/features/content/services/content-service";
import { initPage, type LocaleParams } from "@/lib/page";

export default async function Page(props: LocaleParams) {
  const { locale } = await initPage(props);
  return <LegalPage document={await getPage(locale, "terms-of-service")} />;
}
