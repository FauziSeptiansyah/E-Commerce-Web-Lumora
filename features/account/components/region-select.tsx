"use client";

import { Select } from "@/components/ui";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import provinces from "@/public/wilayah/provinsi.json";

type City = { name: string; districts: string[] };
type Value = { province?: string; city?: string; district?: string };

/** Daftar kota dan kecamatan tiap provinsi diambil dari /wilayah/<kode>.json saat provinsi dipilih. */
const cache = new Map<string, Promise<City[]>>();
function loadCities(code: string) {
  let pending = cache.get(code);
  if (!pending) {
    pending = fetch(`/wilayah/${code}.json`).then((response) => (response.ok ? (response.json() as Promise<City[]>) : []));
    cache.set(code, pending);
    pending.catch(() => cache.delete(code));
  }
  return pending;
}

/** Nilai lama yang tidak ada di daftar tetap ditampilkan supaya alamat yang sudah tersimpan tidak hilang. */
const withCurrent = (names: string[], current?: string) => (current && !names.includes(current) ? [current, ...names] : names);

/** Provinsi, kota/kabupaten, dan kecamatan berurutan: pilihan berikutnya hanya berisi wilayah di bawah pilihan sebelumnya. */
export function RegionSelect({ defaultValue }: { defaultValue?: Value }) {
  const t = useTranslations("form");
  const [province, setProvince] = useState(defaultValue?.province ?? "");
  const [city, setCity] = useState(defaultValue?.city ?? "");
  const [district, setDistrict] = useState(defaultValue?.district ?? "");
  const [cities, setCities] = useState<City[]>([]);
  const [loadedFor, setLoadedFor] = useState("");

  const code = provinces.find((p) => p.name === province)?.code;
  useEffect(() => {
    if (!code) return;
    let current = true;
    loadCities(code).then((list) => {
      if (current) { setCities(list); setLoadedFor(code); }
    }).catch(() => undefined);
    return () => { current = false; };
  }, [code]);

  const ready = Boolean(code) && loadedFor === code;
  const cityNames = ready ? cities.map((c) => c.name) : [];
  const districtNames = ready ? (cities.find((c) => c.name === city)?.districts ?? []) : [];
  const placeholder = <option value="" disabled>{t("select")}</option>;

  return (
    <>
      <Select label={t("province")} name="province" value={province} required autoComplete="address-level1"
        onChange={(e) => { setProvince(e.target.value); setCity(""); setDistrict(""); setCities([]); setLoadedFor(""); }}>
        {placeholder}
        {withCurrent(provinces.map((p) => p.name), defaultValue?.province).map((name) => <option key={name}>{name}</option>)}
      </Select>
      <Select label={t("city")} name="city" value={city} required disabled={!province} autoComplete="address-level2"
        onChange={(e) => { setCity(e.target.value); setDistrict(""); }}>
        {placeholder}
        {withCurrent(cityNames, defaultValue?.city).map((name) => <option key={name}>{name}</option>)}
      </Select>
      <Select label={t("district")} name="district" value={district} required disabled={!city} onChange={(e) => setDistrict(e.target.value)}>
        {placeholder}
        {withCurrent(districtNames, defaultValue?.district).map((name) => <option key={name}>{name}</option>)}
      </Select>
    </>
  );
}
