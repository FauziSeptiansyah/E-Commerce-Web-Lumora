"use client";

import { Input, Select } from "@/components/ui";
import { useTranslations } from "next-intl";

/** Shared by checkout and the address book. Region options are dummy data. */
export function AddressFields() {
  const t = useTranslations("form");
  const pick = <option value="" disabled>{t("select")}</option>;
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <Select label={t("country")} name="country" defaultValue="id" required autoComplete="country">
          <option value="id">Indonesia</option>
          <option value="my">Malaysia</option>
          <option value="sg">Singapore</option>
          <option value="th">Thailand</option>
          <option value="ph">Philippines</option>
        </Select>
      </div>
      <Input label={t("firstName")} name="firstName" autoComplete="given-name" required />
      <Input label={t("lastName")} name="lastName" autoComplete="family-name" required />
      <div className="sm:col-span-2"><Input label={t("phone")} name="phone" type="tel" autoComplete="tel" required /></div>
      <div className="sm:col-span-2"><Input label={t("address")} name="address" autoComplete="street-address" required /></div>
      <Select label={t("province")} name="province" defaultValue="" required>{pick}<option>Jawa Barat</option><option>Jawa Timur</option></Select>
      <Select label={t("city")} name="city" defaultValue="" required>{pick}<option>Bandung</option><option>Surabaya</option></Select>
      <Select label={t("district")} name="district" defaultValue="" required>{pick}<option>Cibinong</option><option>Bojong Gede</option></Select>
      <Input label={t("postalCode")} name="postalCode" inputMode="numeric" pattern="[0-9]{5}" autoComplete="postal-code" required />
    </div>
  );
}
