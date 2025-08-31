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

export default function Wishlist() {
  const wishlistProduct = product.slice(0, 4);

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

          {/* Wishlist */}
          <div className="flex flex-col items-center justify-center px-6 py-20">
            <div className="w-full">
              {/* Card Produk */}
              {wishlistProduct.map((item) => (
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
                  <div className="flex-1 px-4">
                    <h3 className="text-sm font-medium">{item.name}</h3>
                    <p className="text-xs text-gray-600">
                      Rp {item.price.toLocaleString("id-ID")}
                    </p>
                    {/* Status Stok */}
                    <p
                      className={`text-xs mt-1 ${
                        item.stock > 0 ? "text-green-600" : "text-red-500"
                      }`}
                    >
                      {item.stock > 0 ? "Available" : "Out of stock"}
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
