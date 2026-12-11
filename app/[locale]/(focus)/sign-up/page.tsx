import { Button, Input } from "@/components/ui";
import { getTranslations } from "next-intl/server";
import { BirthDateField } from "@/features/account/components/birth-date-field";
import { ApiForm } from "@/components/forms/api-form";
import { signUp } from "@/features/auth/actions";
import { AuthSplit } from "@/features/auth/components/auth-split";
import { AuthCard } from "@/features/auth/components/auth-card";
import { PasswordFields } from "@/features/auth/components/password-fields";
import { Link } from "@/i18n/navigation";
import { initPage, type LocaleParams } from "@/lib/page";

export default async function SignUpPage(props: LocaleParams) {
  await initPage(props);
  const t = await getTranslations("auth");
  const form = await getTranslations("form");
  return (
    <AuthSplit>
    <AuthCard title={t("signUp")}>
      <ApiForm action={signUp} submitLabel={t("continue")}>
        <div className="grid gap-4 sm:grid-cols-2">
          <Input label={form("firstName")} name="firstName" autoComplete="given-name" required />
          <Input label={form("lastName")} name="lastName" autoComplete="family-name" required />
        </div>
        <Input label={form("email")} name="email" type="email" autoComplete="email" required />
        <Input label={form("phone")} name="phone" type="tel" autoComplete="tel" required />
        <PasswordFields />
        <BirthDateField />
      </ApiForm>
      <Button asChild variant="link" size="inline" className="min-h-11"><Link href="/sign-in">{t("haveAccount")}</Link></Button>
    </AuthCard>
    </AuthSplit>
  );
}
