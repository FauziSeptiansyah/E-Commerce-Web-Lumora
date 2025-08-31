import { Layout } from "../layout/Layout";
import { product } from "../utils/data";
import {
  accountIcon,
  homeIcon,
  heartIcon,
  packageIcon,
  voucherIcon,
  exitIcon,
} from "../utils/dataSvg";

export default function DetailOrder() {
  return (
    <Layout>
      <div className="relative">
        {/* Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 max-w-7xl mx-auto">
          {/* List Page */}
          <div className="flex flex-col items-center justify-center px-6 py-20">
            <div className="w-full">
              <div className="space-y-1">
                <h2 className="text-2xl font-medium">Hi, User</h2>
                <span className="text-xs text-gray-600">
                  Manage your account settings and personal information.
                </span>
              </div>

              {/* Page menu */}
              <section className="mt-2">
                <div className="flex gap-2 items-center">
                  <div>
                    {accountIcon.svg && (
                      <div
                        dangerouslySetInnerHTML={{ __html: accountIcon.svg }}
                      />
                    )}
                  </div>
                  <p className="text-md font-semibold py-4">Account</p>
                </div>
                {/* horizontal line */}
                <div className="w-full h-px bg-zinc-400 mx-auto" />
                <div className="flex gap-2 items-center">
                  <div>
                    {homeIcon.svg && (
                      <div dangerouslySetInnerHTML={{ __html: homeIcon.svg }} />
                    )}
                  </div>
                  <p className="text-md font-semibold py-4">Address book</p>
                </div>
                {/* horizontal line */}
                <div className="w-full h-px bg-zinc-400 mx-auto" />
                <div className="flex gap-2 items-center">
                  <div>
                    {heartIcon.svg && (
                      <div
                        dangerouslySetInnerHTML={{ __html: heartIcon.svg }}
                      />
                    )}
                  </div>
                  <p className="text-md font-semibold py-4">Wishlist</p>
                </div>
                {/* horizontal line */}
                <div className="w-full h-px bg-zinc-400 mx-auto" />
                <div className="flex gap-2 items-center">
                  <div>
                    {packageIcon.svg && (
                      <div
                        dangerouslySetInnerHTML={{ __html: packageIcon.svg }}
                      />
                    )}
                  </div>
                  <p className="text-md font-semibold py-4">My orders</p>
                </div>
                {/* horizontal line */}
                <div className="w-full h-px bg-zinc-400 mx-auto" />
                <div className="flex gap-2 items-center">
                  <div>
                    {voucherIcon.svg && (
                      <div
                        dangerouslySetInnerHTML={{ __html: voucherIcon.svg }}
                      />
                    )}
                  </div>
                  <p className="text-md font-semibold py-4">
                    Gift card & voucher
                  </p>
                </div>
                {/* horizontal line */}
                <div className="w-full h-px bg-zinc-400 mx-auto" />
                <div className="flex gap-2 items-center">
                  <div>
                    {exitIcon.svg && (
                      <div dangerouslySetInnerHTML={{ __html: exitIcon.svg }} />
                    )}
                  </div>
                  <p className="text-md font-semibold py-4 text-red-500">
                    Log out
                  </p>
                </div>
              </section>
            </div>
          </div>

          {/* Order Product */}
          <div className="flex flex-col items-center justify-center px-6 py-20">
            <div className="w-full">
              {/* Detail Invoice */}
              <div className="w-full border border-gray-300 items-center justify-between p-3 mb-4">
                <span className="text-xs font-bold">Waiting for payments</span>

                <p>
                  <span className="w-32 inline-block">No. Invoice </span> :
                  INV-LMA/20250702/249275
                </p>
                <p>
                  <span className="w-32 inline-block">Purchase Date</span> :
                  2025-07-02 09:49:00
                </p>
              </div>

              {/* Card Produk */}
              {product
                .filter((item) => item.id === 1) // hanya ambil item dengan id 1
                .map((item) => {
                  const productItem = product.find((p) => p.id === 1); // cari data produk

                  if (!productItem) return null; // jika tidak ketemu, jangan render apapun

                  const finalPrice =
                    productItem.price -
                    (productItem.price * productItem.discount) / 100;

                  return (
                    <div
                      key={item.id}
                      className="w-full border border-gray-300 flex items-center justify-between p-3 mb-4"
                    >
                      {/* Gambar Produk */}
                      <div className="w-16 h-20 bg-gray-100 overflow-hidden">
                        <img
                          src={item.image}
                          alt="Product"
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* Info Produk */}
                      <div className="flex-1 px-4 space-y-2">
                        <h3>{item.name}</h3>
                        <p className="text-xs">
                          {item.color} | {item.size}
                        </p>
                        <p className="text-xs text-gray-600">
                          Total : Rp {finalPrice.toLocaleString("id-ID")}
                        </p>
                      </div>
                    </div>
                  );
                })}

              {/* Detail Order */}
              <div className="w-full border border-gray-300 items-center justify-between p-3 mb-4">
                <p>
                  <span className="w-32 inline-block">Courier</span> : sicepat -
                  REG
                </p>
                <p>
                  <span className="w-32 inline-block">Tracking Number</span> :
                  INV-LMA/20250702/249275
                </p>
                <p>
                  <span className="w-32 inline-block">Address</span> : Jl.Edi
                  Santoso, Rawageni, Depok, Jawabarat, 16467, Indonesia Rp 0 IDR
                </p>
                <p>
                  <span className="w-32 inline-block">Phone Number</span> :
                  082112539215
                </p>
              </div>

              {/* Detail Payment */}
              <div className="w-full border border-gray-300 items-center justify-between p-3 mb-4">
                <p>
                  <span className="w-32 inline-block">Total Item</span> : Rp
                  127.000 IDR
                </p>
                <p>
                  <span className="w-32 inline-block">Shipping cost</span> : Rp
                  0 IDR
                </p>
                <p>
                  <span className="w-32 inline-block">Voucher</span> : Rp 0 IDR
                </p>
                <p className="font-semibold text-black">
                  <span className="w-32 inline-block">Grand Total</span> : Rp
                  127.000 IDR
                </p>
              </div>

              <button className="py-2 w-full bg-green-600 text-white hover:bg-green-700">
                Pay Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
