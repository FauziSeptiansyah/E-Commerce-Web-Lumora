"use client";

import { Input } from "@/components/ui";
import { useTranslations } from "next-intl";
import { ApiForm } from "@/components/forms/api-form";
import { saveAddress } from "@/features/account/actions";
import type * as C from "@/data/contract/types";

/** Tambah atau ubah satu alamat; `address` kosong berarti alamat baru. */
export function AddressForm({ address, submitLabel }: { address?: C.CustomerAddress; submitLabel: string }) {
  const t = useTranslations("form");
  return (
    <ApiForm action={saveAddress} submitLabel={submitLabel}>
      {address && <input type="hidden" name="id" value={address.id} />}
      <div className="grid gap-4 sm:grid-cols-2">
        <Input label={t("addressLabel")} name="label" defaultValue={address?.label} placeholder="Rumah" required />
        <Input label={t("recipientName")} name="recipientName" autoComplete="name" defaultValue={address?.recipientName} required />
        <div className="sm:col-span-2"><Input label={t("phone")} name="phone" type="tel" autoComplete="tel" defaultValue={address?.phone} required /></div>
        <div className="sm:col-span-2"><Input label={t("address")} name="street" autoComplete="street-address" defaultValue={address?.street} required /></div>
        <Input label={t("province")} name="province" defaultValue={address?.province} required />
        <Input label={t("city")} name="city" defaultValue={address?.city} required />
        <Input label={t("district")} name="district" defaultValue={address?.district} required />
        <Input label={t("postalCode")} name="postalCode" inputMode="numeric" pattern="[0-9]{5}" autoComplete="postal-code" defaultValue={address?.postalCode} required />
      </div>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" name="isDefault" defaultChecked={address?.isDefault} className="size-4" />{t("makeDefault")}
      </label>
    </ApiForm>
  );
}
