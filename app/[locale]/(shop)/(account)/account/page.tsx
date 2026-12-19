import { Input } from "@/components/ui";
import { getTranslations } from "next-intl/server";
import { BirthDateField } from "@/features/account/components/birth-date-field";
import { ApiForm } from "@/components/forms/api-form";
import { changePassword, updateProfile } from "@/features/auth/actions";
import { updatePromoOptIn } from "@/features/notifications/actions";
import { getProfile } from "@/lib/customer";
import { initPage, type LocaleParams } from "@/lib/page";

export default async function AccountPage(props: LocaleParams) {
  await initPage(props);
  const t = await getTranslations("form");
  const account = await getTranslations("account");
  const profile = await getProfile();
  return (
    <>
      <h1 className="mb-6 font-serif text-3xl !font-extralight uppercase md:mb-8 md:text-5xl">{account("profile")}</h1>
      <ApiForm action={updateProfile} submitLabel={account("update")}>
        <div className="grid gap-4 sm:grid-cols-2">
          <Input label={t("firstName")} name="firstName" autoComplete="given-name" defaultValue={profile?.firstName} required />
          <Input label={t("lastName")} name="lastName" autoComplete="family-name" defaultValue={profile?.lastName} required />
        </div>
        {/* Email tidak bisa diubah dari sini. */}
        <Input label={t("email")} name="email" type="email" autoComplete="email" defaultValue={profile?.email} readOnly />
        <Input label={t("phone")} name="phone" type="tel" autoComplete="tel" defaultValue={profile?.phone ?? ""} required />
        <BirthDateField defaultValue={profile?.birthDate} />
      </ApiForm>

      <h2 className="mb-4 mt-12 font-serif text-2xl !font-extralight uppercase md:text-3xl">{account("changePassword")}</h2>
      <ApiForm action={changePassword} submitLabel={account("change")}>
        <Input label={account("currentPassword")} name="currentPassword" type="password" autoComplete="current-password" required />
        <Input label={account("newPassword")} hint={t("passwordHint")} name="newPassword" type="password" autoComplete="new-password" minLength={8} required />
        <Input label={t("confirmPassword")} name="confirmPassword" type="password" autoComplete="new-password" minLength={8} required />
      </ApiForm>

      <h2 className="mb-4 mt-12 font-serif text-2xl !font-extralight uppercase md:text-3xl">{account("promoTitle")}</h2>
      <ApiForm action={updatePromoOptIn} submitLabel={account("update")}>
        <label className="flex min-h-11 items-start gap-3 text-sm">
          <input type="checkbox" name="marketingOptIn" className="mt-0.5 size-5 accent-ink" defaultChecked={profile?.marketingOptIn} />
          <span>{account("promoText")}</span>
        </label>
      </ApiForm>
    </>
  );
}
