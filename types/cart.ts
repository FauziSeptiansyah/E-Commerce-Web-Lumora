import type { Size } from "./catalog";

export interface CartLine {
  productId: string;
  size: Size;
  quantity: number;
  /** Harga satuan saat transaksi (salinan di pesanan). Kosong untuk keranjang. */
  unitPrice?: number;
}
