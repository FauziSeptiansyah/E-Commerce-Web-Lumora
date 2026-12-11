import { Button, Input } from "@/components/ui";
import { getTranslations } from "next-intl/server";
import { ApiForm } from "@/components/forms/api-form";
import { signIn } from "@/features/auth/actions";
import { AuthSplit } from "@/features/auth/components/auth-split";
import { AuthCard } from "@/features/auth/components/auth-card";
import { Link } from "@/i18n/navigation";
import { initPage, type LocaleParams } from "@/lib/page";

export default async function SignInPage(props: LocaleParams) {
  await initPage(props);
  const t = await getTranslations("auth");
  const form = await getTranslations("form");
  return (
    <AuthSplit>
      <div>
        <AuthCard title={t("signIn")}>
          <ApiForm action={signIn} submitLabel={t("signIn")}>
            <Input label={form("email")} name="email" type="email" autoComplete="email" required />
            <Input label={form("password")} name="password" type="password" autoComplete="current-password" required />
          </ApiForm>
          <Button asChild variant="link" size="inline" className="min-h-11"><Link href="/forget-password">{t("forgot")}</Link></Button>
        </AuthCard>
      </div>
      <div className="mx-auto w-full max-w-md border-t border-line pt-8">
        <AuthCard title={t("newUser")} description={t("newUserText")}>
          <Button asChild variant="outline" size="lg" block><Link href="/sign-up">{t("createAccount")}</Link></Button>
        </AuthCard>
      </div>
    </AuthSplit>
  );
}
