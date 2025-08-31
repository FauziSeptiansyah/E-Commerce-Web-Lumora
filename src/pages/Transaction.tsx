import { brand, product } from "../utils/data";
import {
  deliveryIcon,
  warnigIcon,
  checkIcon,
  arrowIcon,
} from "../utils/dataSvg";

export default function Transaction() {
  const brandImage = brand.find((item) => item.id === 1)?.image;
  const selectedProduct = product.find((item) => item.id === 1);
  const finalPrice =
    selectedProduct!.price * (1 - selectedProduct!.discount / 100);

  return (
    <section className="min-h-screen bg-white text-black">
      {/* Logo */}
      <div className="flex justify-center items-center py-5 border-b border-gray-200">
        <img src={brandImage} alt="Lumora" />
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-x-8">
        {/* Detail Address */}
        <div className="py-6 space-y-6">
          <div>
            <h2 className="text-lg font-medium mb-2">Contact</h2>
            <input
              type="text"
              placeholder="Address"
              className="w-full border border-gray-400 px-4 py-3 text-sm focus:outline-none focus:ring focus:ring-black"
            />
          </div>

          <div>
            <h2 className="text-lg font-medium mb-2">Delivery</h2>
            <form className="space-y-4">
              <select
                defaultValue=""
                className="w-full border border-gray-400 px-4 py-3 text-sm focus:outline-none focus:ring focus:ring-black"
              >
                <option value="" className="text-gray-400">
                  Country/Region
                </option>
                <option value="id">Indonesia</option>
                <option value="my">Malaysia</option>
                <option value="sg">Singapore</option>
                <option value="th">Thailand</option>
                <option value="ph">Philippines</option>
              </select>

              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  placeholder="First Name"
                  className="w-full border border-gray-400 px-4 py-3 text-sm focus:outline-none focus:ring focus:ring-black"
                />
                <input
                  type="text"
                  placeholder="Last Name"
                  className="w-full border border-gray-400 px-4 py-3 text-sm focus:outline-none focus:ring focus:ring-black"
                />
              </div>

              <input
                type="text"
                placeholder="Mobile number phone"
                className="w-full border border-gray-400 px-4 py-3 text-sm focus:outline-none focus:ring focus:ring-black"
              />

              <input
                type="text"
                placeholder="Address"
                className="w-full border border-gray-400 px-4 py-3 text-sm focus:outline-none focus:ring focus:ring-black"
              />

              <div className="grid grid-cols-2 gap-4">
                <select
                  defaultValue=""
                  className="w-full border border-gray-400 px-4 py-3 text-sm focus:outline-none focus:ring focus:ring-black"
                >
                  <option value="" disabled hidden>
                    Provience
                  </option>
                  <option value="jabar">Jawa Barat</option>
                  <option value="jatim">Jawa Timur</option>
                </select>
                <select
                  defaultValue=""
                  className="w-full border border-gray-400 px-4 py-3 text-sm focus:outline-none focus:ring focus:ring-black"
                >
                  <option value="" disabled hidden>
                    City
                  </option>
                  <option value="bandung">Bandung</option>
                  <option value="surabaya">Surabaya</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <select
                  defaultValue=""
                  className="w-full border border-gray-400 px-4 py-3 text-sm focus:outline-none focus:ring focus:ring-black"
                >
                  <option value="" disabled hidden>
                    District
                  </option>
                  <option value="cibinong">Cibinong</option>
                  <option value="bojonggede">Bojong Gede</option>
                </select>
                <input
                  type="text"
                  placeholder="Postal Code"
                  className="w-full border border-gray-400 px-4 py-3 text-sm focus:outline-none focus:ring focus:ring-black"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-black text-white py-3 font-medium mt-2"
              >
                Update
              </button>
            </form>
          </div>
        </div>

        {/* Detail Product */}
        <div className="px-6 py-6 border-t md:border-t-0 md:border-l border-gray-200 space-y-6">
          <h2 className="text-lg font-medium">Product</h2>

          <div className="flex gap-3 items-center">
            <img
              src={selectedProduct!.image}
              alt={selectedProduct!.name}
              className="h-20 object-cover"
            />
            <div className="w-full">
              <div className="flex justify-between font-semibold">
                <p>{selectedProduct!.name}</p>
                <p>Rp {finalPrice.toLocaleString("id-ID")}</p>
              </div>
              <div className="text-sm">
                <p>
                  {selectedProduct!.color} / {selectedProduct!.size}
                </p>
                <p>Quantity 1</p>
                <p>Weight {selectedProduct!.weight} gram</p>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm mb-2">Note for seller</label>
            <input
              type="text"
              placeholder="Type your note here"
              className="w-full border border-gray-400 px-4 py-3 text-sm focus:outline-none focus:ring focus:ring-black"
            />
          </div>

          <div className="space-y-4 text-sm">
            <div className="flex justify-between">
              <p>Subtotal</p>
              <p>Rp {finalPrice.toLocaleString("id-ID")}</p>
            </div>
            <div className="flex justify-between">
              <p>Shipping</p>
              <p>Rp. 0</p>
            </div>
            <div className="flex justify-between">
              <p>Discount Voucher</p>
              <p>Rp. 0</p>
            </div>
            <div className="flex justify-between text-lg">
              <p>Total</p>
              <p>Rp {finalPrice.toLocaleString("id-ID")}</p>
            </div>
          </div>

          <div className="flex justify-end">
            <button className="bg-black text-white px-8 py-2">
              Place Order
            </button>
          </div>

          <div className="space-y-4">
            <p className="font-medium">Help and services</p>
            {[deliveryIcon, warnigIcon, checkIcon].map((icon, i) => (
              <div key={i}>
                <div className="flex justify-between items-center">
                  <div className="flex gap-2 items-center">
                    <div
                      dangerouslySetInnerHTML={{ __html: icon.svg }}
                      className="shrink-0"
                    />
                    <p className="text-sm py-4">
                      {i === 0 && "Free standard shipping + 30 days return"}
                      {i === 1 && "Need assistance"}
                      {i === 2 && "100% Secure Payment"}
                    </p>
                  </div>
                  <div
                    dangerouslySetInnerHTML={{ __html: arrowIcon.svg }}
                  />
                </div>
                <div className="w-full h-px bg-zinc-400" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
