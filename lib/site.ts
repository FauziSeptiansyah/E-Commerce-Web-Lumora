import type * as C from "@/types/contract";
import { apiGet } from "@/lib/api";

/** Kontak dan aturan toko dari backend (/v1/settings). Menggantikan config/site.ts. */
export async function getSite() {
  const s = await apiGet<C.StoreSettings>("settings");
  return {
    supportEmail: s.supportEmail,
    phone: s.phone,
    whatsapp: s.whatsapp,
    address: s.address,
    freeShippingFrom: s.freeShippingThreshold,
  };
}
