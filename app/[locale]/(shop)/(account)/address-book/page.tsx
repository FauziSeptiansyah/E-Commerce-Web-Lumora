import { getTranslations } from "next-intl/server";
import { AddressFields } from "@/features/account/components/address-fields";
import { DemoForm } from "@/components/forms/demo-form";
import { initPage, type LocaleParams } from "@/lib/page";

export default async function AddressBookPage(props: LocaleParams) {
  await initPage(props);
  const t = await getTranslations("account");
  return (
    <>
      <h1 className="mb-6 font-serif text-3xl !font-extralight uppercase md:mb-8 md:text-5xl">{t("addresses")}</h1>
      <DemoForm submitLabel={t("update")}><AddressFields /></DemoForm>
    </>
  );
}
