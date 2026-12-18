import { Button, Input } from "@/components/ui";
import { getTranslations } from "next-intl/server";
import { ApiForm } from "@/components/forms/api-form";
import { signIn } from "@/features/auth/actions";
import { AuthSplit } from "@/features/auth/components/auth-split";
import { AuthCard } from "@/features/auth/components/auth-card";
import { Link } from "@/i18n/navigation";
import { initPage, type LocaleParams } from "@/lib/page";
import { safeNext } from "@/lib/sign-in";

export default async function SignInPage(props: LocaleParams & { searchParams: Promise<{ expired?: string; next?: string; reset?: string }> }) {
  await initPage(props);
  const { expired, next, reset } = await props.searchParams;
  const t = await getTranslations("auth");
  const form = await getTranslations("form");
  return (
    <AuthSplit>
      <div>
        <AuthCard title={t("signIn")} description={reset === "1" ? t("resetDone") : expired === "1" ? t("expired") : undefined}>
          <ApiForm action={signIn} submitLabel={t("signIn")}>
            <input type="hidden" name="next" value={safeNext(next) ?? ""} />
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
