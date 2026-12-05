import type { Order, Voucher } from "@lumora/types";

// Dummy records. Recipient details are placeholders, not a real person.
export const orders: Order[] = [
  {
    invoice: "LMA-20250702-249275",
    status: "awaitingPayment",
    createdAt: "2025-07-02T09:49:00+07:00",
    lines: [{ productId: "1", size: "S", quantity: 1 }],
    shippingCost: 0,
    discount: 0,
    courier: "SiCepat REG",
    trackingNumber: null,
    recipient: { address: "Jl. Contoh No. 1, Depok, Jawa Barat 16400, Indonesia", phone: "0800-0000-0000" },
  },
  {
    invoice: "LMA-20250615-118204",
    status: "completed",
    createdAt: "2025-06-15T14:10:00+07:00",
    lines: [{ productId: "5", size: "M", quantity: 2 }],
    shippingCost: 0,
    discount: 0,
    courier: "JNE REG",
    trackingNumber: "CONTOH-000123",
    recipient: { address: "Jl. Contoh No. 1, Depok, Jawa Barat 16400, Indonesia", phone: "0800-0000-0000" },
  },
];

export const vouchers: Voucher[] = [
  {
    code: "DV-F140",
    percentOff: 25,
    validUntil: "2027-01-20",
    title: { id: "Diskon ongkir untuk pembelian pertama", en: "Delivery discount on your first purchase" },
  },
];
