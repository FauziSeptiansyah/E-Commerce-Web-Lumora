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
import { formatDate } from "../utils/FormatDate";
import { useState } from "react";

export default function OrderStatus() {
  const orderProduct = product.slice(0, 4);
  const statuses = ["Waiting For Payment", "Packed", "In Delivery", "Finished"];
  const [activeStatus, setActiveStatus] = useState("Waiting For Payment");

  return (
    <Layout>
      <div className="relative">
        {/* Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 max-w-7xl mx-auto">
          {/* Sign In */}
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
              {/* Status Order */}
              <div className="flex gap-6 border-b border-gray-200 mb-4">
                {statuses.map((status) => (
                  <button
                    key={status}
                    onClick={() => setActiveStatus(status)}
                    className={`pb-2 text-sm ${
                      activeStatus === status
                        ? "border-b-2 border-black font-semibold"
                        : "text-gray-500"
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>

              {/* Card Produk */}
              {orderProduct.map((item) => (
                <div className="w-full border border-gray-300 flex items-center justify-between p-3 mb-4">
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
                    <p className="text-xs text-gray-600">
                      {formatDate(new Date().toString())}{" "}
                      <span className="text-xs font-bold">
                        | Waiting for payments
                      </span>
                    </p>
                    <h3 className="text-sm font-medium">
                      INV-LMA/20250702/249275
                    </h3>
                    <p className="text-xs text-gray-600">
                      Total : Rp{" "}
                      {(
                        product.find((item) => item.id === 1)!.price *
                        (1 -
                          product.find((item) => item.id === 1)!.discount / 100)
                      ).toLocaleString("id-ID")}
                    </p>
                  </div>

                  {/* Tombol Aksi */}
                  <div className="flex flex-col gap-2">
                    <button className="text-xs px-3 py-1 border border-red-500 text-red-500 hover:bg-red-100">
                      Remove
                    </button>
                    <button className="text-xs px-3 py-1 bg-green-600 text-white hover:bg-green-700">
                      Buy Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
