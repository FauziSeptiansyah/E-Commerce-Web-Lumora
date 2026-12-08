import { Button, EmptyState } from "@/components/ui";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export default function NotFound() {
  const t = useTranslations("notFound");
  return (
    <main className="mx-auto max-w-xl px-4 py-24">
      <EmptyState title={t("title")} action={<Button asChild><Link href="/">{t("home")}</Link></Button>} />
    </main>
  );
}
