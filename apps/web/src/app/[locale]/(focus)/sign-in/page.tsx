import { Button, Input } from "@lumora/ui";
import { getTranslations } from "next-intl/server";
import { DemoForm } from "@/components/forms/demo-form";
import { AuthCard } from "@/features/auth/components/auth-card";
import { Link } from "@/i18n/navigation";
import { initPage, type LocaleParams } from "@/lib/page";

export default async function SignInPage(props: LocaleParams) {
  await initPage(props);
  const t = await getTranslations("auth");
  const form = await getTranslations("form");
  return (
    <div className="mx-auto grid max-w-4xl gap-12 md:grid-cols-2 md:divide-x md:divide-line">
      <div className="md:pr-6">
        <AuthCard title={t("signIn")}>
          <DemoForm submitLabel={t("signIn")}>
            <Input label={form("email")} name="email" type="email" autoComplete="email" required />
            <Input label={form("password")} name="password" type="password" autoComplete="current-password" required />
          </DemoForm>
          <Button asChild variant="link" size="inline" className="min-h-11"><Link href="/forget-password">{t("forgot")}</Link></Button>
        </AuthCard>
      </div>
      <div className="md:pl-6">
        <AuthCard title={t("newUser")} description={t("newUserText")}>
          <Button asChild variant="outline" size="lg" block><Link href="/sign-up">{t("createAccount")}</Link></Button>
        </AuthCard>
      </div>
    </div>
  );
}
