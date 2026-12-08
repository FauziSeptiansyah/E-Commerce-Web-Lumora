import { getTranslations } from "next-intl/server";
import { DemoForm } from "@/components/forms/demo-form";
import { AuthSplit } from "@/features/auth/components/auth-split";
import { AuthCard } from "@/features/auth/components/auth-card";
import { PasswordFields } from "@/features/auth/components/password-fields";
import { initPage, type LocaleParams } from "@/lib/page";

export default async function NewPasswordPage(props: LocaleParams) {
  await initPage(props);
  const t = await getTranslations("auth");
  return (
    <AuthSplit>
    <AuthCard title={t("newPassword")} description={t("newPasswordText")}>
      <DemoForm submitLabel={t("continue")} matchPasswords><PasswordFields /></DemoForm>
    </AuthCard>
    </AuthSplit>
  );
}
