import { Input } from "@/components/ui";
import { getTranslations } from "next-intl/server";
import { BirthDateField } from "@/features/account/components/birth-date-field";
import { DemoForm } from "@/components/forms/demo-form";
import { initPage, type LocaleParams } from "@/lib/page";

export default async function AccountPage(props: LocaleParams) {
  await initPage(props);
  const t = await getTranslations("form");
  const account = await getTranslations("account");
  return (
    <>
      <h1 className="mb-6 font-serif text-3xl !font-extralight uppercase md:mb-8 md:text-5xl">{account("profile")}</h1>
      <DemoForm submitLabel={account("update")}>
        <div className="grid gap-4 sm:grid-cols-2">
          <Input label={t("firstName")} name="firstName" autoComplete="given-name" />
          <Input label={t("lastName")} name="lastName" autoComplete="family-name" />
        </div>
        <Input label={t("email")} name="email" type="email" autoComplete="email" />
        <Input label={t("phone")} name="phone" type="tel" autoComplete="tel" />
        <BirthDateField />
      </DemoForm>
    </>
  );
}
