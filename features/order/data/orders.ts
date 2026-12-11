import type { Voucher } from "@/types";
import type * as C from "@/data/contract/types";
import vouchersJson from "@/data/contract/data/vouchers.json";

// Voucher contoh dari Data-Contract-Lumora. Pesanan sudah dari API; voucher pelanggan belum punya endpoint.
// Web hanya menampilkan voucher persen yang masih berlaku.
export const vouchers: Voucher[] = (vouchersJson as unknown as C.Voucher[])
  .filter((v) => v.isActive && v.discountType === "percent" && Date.parse(v.endsAt) > Date.now())
  .map((v) => ({ code: v.code, percentOff: v.value, validUntil: v.endsAt.slice(0, 10), title: v.title }));
