import { Input } from "@/components/ui";
import { getTranslations } from "next-intl/server";
import { BirthDateField } from "@/features/account/components/birth-date-field";
import { ApiForm } from "@/components/forms/api-form";
import { updateProfile } from "@/features/auth/actions";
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
    </>
  );
}
