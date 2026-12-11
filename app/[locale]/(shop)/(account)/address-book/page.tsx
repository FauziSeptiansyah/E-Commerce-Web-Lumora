import { Button, Card } from "@/components/ui";
import { getTranslations } from "next-intl/server";
import type * as C from "@/data/contract/types";
import { AddressForm } from "@/features/account/components/address-form";
import { deleteAddress } from "@/features/account/actions";
import { initPage, type LocaleParams } from "@/lib/page";
import { meRequest } from "@/lib/session";

export default async function AddressBookPage(props: LocaleParams) {
  await initPage(props);
  const t = await getTranslations("account");
  const addresses = (await meRequest<C.CustomerAddress[]>("/addresses")) ?? [];
  return (
    <>
      <h1 className="mb-6 font-serif text-3xl !font-extralight uppercase md:mb-8 md:text-5xl">{t("addresses")}</h1>
      <ul className="mb-10 space-y-4">
        {addresses.map((a) => (
          <li key={a.id}>
            <Card className="space-y-4">
              <div className="flex items-start justify-between gap-3 text-sm">
                <div>
                  <p className="font-semibold">{a.label}{a.isDefault && <span className="ml-2 text-xs font-normal text-accent">{t("defaultAddress")}</span>}</p>
                  <p>{a.recipientName} · {a.phone}</p>
                  <p className="text-muted">{[a.street, a.district, a.city, a.province, a.postalCode].join(", ")}</p>
                </div>
                <form action={deleteAddress}>
                  <input type="hidden" name="id" value={a.id} />
                  <Button type="submit" variant="link" size="inline" className="text-danger">{t("delete")}</Button>
                </form>
              </div>
              <details>
                <summary className="min-h-11 cursor-pointer text-sm underline">{t("edit")}</summary>
                <div className="pt-4"><AddressForm address={a} submitLabel={t("update")} /></div>
              </details>
            </Card>
          </li>
        ))}
      </ul>
      <h2 className="mb-4 font-serif text-xl">{t("addAddress")}</h2>
      <AddressForm submitLabel={t("addAddress")} />
    </>
  );
}
