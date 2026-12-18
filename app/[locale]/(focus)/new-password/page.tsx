import { getTranslations } from "next-intl/server";
import { AuthSplit } from "@/features/auth/components/auth-split";
import { AuthCard } from "@/features/auth/components/auth-card";
import { ResendCode } from "@/features/auth/components/resend-code";
import { ResetPasswordForm } from "@/features/auth/components/reset-password-form";
import { initPage, type LocaleParams } from "@/lib/page";

export default async function NewPasswordPage(props: LocaleParams & { searchParams: Promise<{ email?: string }> }) {
  await initPage(props);
  const { email = "" } = await props.searchParams;
  const t = await getTranslations("auth");
  return (
    <AuthSplit>
    <AuthCard title={t("newPassword")} description={t("newPasswordText")}>
      <ResetPasswordForm email={email} />
      {email && <ResendCode email={email} />}
    </AuthCard>
    </AuthSplit>
  );
}
