// src/pages/ListProduct.tsx
import { Layout } from "../layout/Layout";
import { product } from "../utils/data";
import { heartIcon } from "../utils/dataSvg";

const Cart = () => {
  const topProducts = product.slice(0, 4);

  return (
    <Layout>
      <section className="max-w-7xl mx-auto px-4">
        {/* Link Page */}
        <div className="flex mb-2">
          <a href="/" className="text-xs">
            Home
          </a>
          <span className="text-xs mx-2">/</span>
          <span className="text-xs underline">Your Shopping Cart</span>
        </div>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Left: Gambar Produk */}
          <div className="md:col-span-2 w-full">
            <div className="overflow-x-auto">
              <table className="table w-full table-fixed border-collapse">
                <thead className="text-xs text-zinc-600 border-b-2 border-zinc-300">
                  <tr>
                    <th className="text-left px-4 py-2 w-2/6">Product</th>
                    <th className="text-left px-4 py-2 w-1/6">Weight</th>
                    <th className="text-left px-4 py-2 w-1/6">Price</th>
                    <th className="text-left px-4 py-2 w-1/6">Quantity</th>
                    <th className="text-left px-4 py-2 w-1/6">Total</th>
                    <th className="text-left px-4 py-2 w-1/12">Delete</th>
                  </tr>
                </thead>

                <tbody>
                  <tr className="border-b border-zinc-300 text-sm">
                    {/* Product */}
                    <td className="px-4 py-3 flex gap-3 items-center">
                      <img
                        src={product[0].image}
                        alt=""
                        className="w-auto h-24 object-cover"
                      />
                      <div>
                        <p className="font-medium">{product[0].name}</p>
                        <div className="flex gap-1 text-xs text-gray-500">
                          <span>{product[0].color}</span>
                          <span>/</span>
                          <span>{product[0].size}</span>
                        </div>
                      </div>
                    </td>

                    {/* Weight */}
                    <td className="px-4 py-3">{product[0].weight} gram</td>

                    {/* Price */}
                    <td className="px-4 py-3">
                      <p className="text-xs line-through text-gray-400">
                        Rp {product[0].price.toLocaleString("id-ID")}
                      </p>
                      <p className="text-sm font-semibold text-black">
                        Rp{" "}
                        {(
                          product[0].price *
                          (1 - product[0].discount / 100)
                        ).toLocaleString("id-ID")}
                      </p>
                    </td>

                    {/* Quantity */}
                    <td className="px-4 py-3">
                      <div className="flex items-center border border-gray-300 overflow-hidden w-fit">
                        <button className="px-3 py-1 text-sm hover:bg-gray-100">
                          −
                        </button>
                        <span className="px-4 py-1 text-sm border-x border-gray-300 text-center">
                          1
                        </span>
                        <button className="px-3 py-1 text-sm hover:bg-gray-100">
                          +
                        </button>
                      </div>
                    </td>

                    {/* Total */}
                    <td className="px-4 py-3 font-semibold text-black">
                      Rp{" "}
                      {(
                        product[0].price *
                        (1 - product[0].discount / 100)
                      ).toLocaleString("id-ID")}
                    </td>

                    {/* Delete */}
                    <td className="px-4 py-3">
                      <button className="text-red-500 font-semibold">
                        Delete
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Right: Detail Produk */}
          <div className="space-y-4">
            <div className="space-2">
              <div className="card border border-zinc-300 rounded-none w-full">
                <div className="card-body">
                  <div className="flex">
                    <div className="gap-1">
                      <h2 className="card-title">Subtotal</h2>
                      <span className="text-xs">
                        Shipping calculated at chechkout
                      </span>
                    </div>
                    <h2 className="card-title ml-auto">
                      Rp{" "}
                      {(
                        product.find((item) => item.id === 1)!.price *
                        (1 -
                          product.find((item) => item.id === 1)!.discount / 100)
                      ).toLocaleString("id-ID")}
                    </h2>
                  </div>
                  <div className="gap-1">
                    <p>Voucher Code</p>
                    <span className="text-xs">
                      If you have a Voucher code, enter it below
                    </span>
                    <input
                      type="text"
                      placeholder="Enter your voucher code"
                      className="border border-zinc-400 mt-4 placeholder:text-xs placeholder:text-zinc-400 w-full px-2 py-4"
                    />
                  </div>
                  <button className="btn btn-black mt-4 w-full text-white uppercase rounded-none">
                    Checkout
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/*  Top Products  */}
        <section className="max-w-7xl mx-auto mt-10">
          <h2 className="text-2xl font-semibold mb-6 uppercase">
            You might also like
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {topProducts.map((item) => {
              return (
                <div key={item.id} className="relative group overflow-hidden">
                  {/* Badge */}
                  {item.discount > 0 && (
                    <div className="absolute top-2 left-2 bg-red-500 text-white text-sm font-semibold px-2 py-1 z-20">
                      {item.discount}% OFF
                    </div>
                  )}

                  {/* Gambar Default + Hover */}
                  <div className="relative aspect-square w-full">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover transition-opacity duration-300 group-hover:opacity-0 absolute top-0 left-0"
                    />
                    <img
                      src={item.image2}
                      alt={`${item.name} hover`}
                      className="w-full h-full object-cover transition-opacity duration-300 opacity-0 group-hover:opacity-100 absolute top-0 left-0"
                    />
                  </div>

                  {/* Detail Produk */}
                  <div className="mt-3">
                    <h3 className="text-lg font-semibold">{item.name}</h3>
                    <div className="flex items-center gap-2">
                      <p className="text-sm line-through text-zinc-400">
                        Rp {item.price.toLocaleString("id-ID")}
                      </p>
                      <p className="font-medium text-black">
                        Rp{" "}
                        {(
                          item.price *
                          (1 - item.discount / 100)
                        ).toLocaleString("id-ID")}
                      </p>
                    </div>
                  </div>

                  {/* Wishlist */}
                  <button className="absolute top-2 right-2 hover:scale-105 transition z-20">
                    {heartIcon.svg && (
                      <div
                        dangerouslySetInnerHTML={{ __html: heartIcon.svg }}
                      />
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      </section>
    </Layout>
  );
};

export default Cart;
