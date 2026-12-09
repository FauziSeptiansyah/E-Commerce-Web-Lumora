// Pintu masuk ke data contoh dari Data-Contract-Lumora. Bentuk data di sini = bentuk kontrak;
// pemetaan ke tipe web ada di features/*/data/*.ts. Saat backend siap, ganti dengan panggilan API.
import type * as C from "./types";
import categories from "./data/categories.json";
import products from "./data/products.json";
import productVariants from "./data/productVariants.json";
import orders from "./data/orders.json";
import orderItems from "./data/orderItems.json";
import shipments from "./data/shipments.json";
import shippingMethods from "./data/shippingMethods.json";
import customers from "./data/customers.json";
import customerAddresses from "./data/customerAddresses.json";
import vouchers from "./data/vouchers.json";
import heroSlides from "./data/heroSlides.json";
import editorials from "./data/editorials.json";
import stores from "./data/stores.json";

export { images, type ImagePath } from "./images";

export const contract = {
  categories: categories as unknown as C.Category[],
  products: products as unknown as C.Product[],
  productVariants: productVariants as unknown as C.ProductVariant[],
  orders: orders as unknown as C.Order[],
  orderItems: orderItems as unknown as C.OrderItem[],
  shipments: shipments as unknown as C.Shipment[],
  shippingMethods: shippingMethods as unknown as C.ShippingMethod[],
  customers: customers as unknown as C.Customer[],
  customerAddresses: customerAddresses as unknown as C.CustomerAddress[],
  vouchers: vouchers as unknown as C.Voucher[],
  heroSlides: heroSlides as unknown as C.HeroSlide[],
  editorials: editorials as unknown as C.Editorial[],
  stores: stores as unknown as C.Store[],
};

/** Pelanggan yang dianggap sedang login (web belum punya login). */
export const demoCustomer = contract.customers[0];
