import { Input } from "@/components/ui";
import { getTranslations } from "next-intl/server";
import { DemoForm } from "@/components/forms/demo-form";
import { AuthSplit } from "@/features/auth/components/auth-split";
import { AuthCard } from "@/features/auth/components/auth-card";
import { initPage, type LocaleParams } from "@/lib/page";

export default async function ForgetPasswordPage(props: LocaleParams) {
  await initPage(props);
  const t = await getTranslations("auth");
  const form = await getTranslations("form");
  return (
    <AuthSplit>
    <AuthCard title={t("recovery")}>
      <DemoForm submitLabel={t("continue")}>
        <Input label={form("email")} name="email" type="email" autoComplete="email" required />
      </DemoForm>
    </AuthCard>
    </AuthSplit>
  );
}
