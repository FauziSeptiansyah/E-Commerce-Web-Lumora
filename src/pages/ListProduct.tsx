// src/pages/ListProduct.tsx
import { Layout } from "../layout/Layout";
import { product } from "../utils/data";
import CustomDropdown from "../components/CustomDropdown";

const ListProduct = () => {
  // Options Dropdown
  const sortOptions = [
    "Best Selling",
    "Alphabetically, A–Z",
    "Alphabetically, Z–A",
    "Price, Low To High",
    "Price, High To Low",
    "Date, Old To New",
    "Date, New To Old",
  ];

  return (
    <Layout>
      <section className="max-w-7xl mx-auto px-4 py-20">
        {/* Link Page */}
        <div className="flex mb-2">
          <a href="/" className="text-xs">
            Home
          </a>
          <span className="text-xs mx-2">/</span>
          <span className="text-xs underline">Menswear</span>
        </div>

        {/* Header Section */}
        <div className="my-10">
          <h1 className="text-3xl font-medium uppercase">Menswear</h1>
        </div>

        {/* Filter section */}
        <div className="flex justify-between mb-10">
          <div className="flex items-center">
            <button className="px-4 py-2 border border-gray-300 hover:bg-gray-100">
              Filter
            </button>
            <div className="w-px h-10 bg-gray-300 mx-4" />
            <div>
              <p className="font-semibold text-xs opacity-40">Showing</p>
              <span className="text-md">
                {product.length} of {product.length} results
              </span>
            </div>
          </div>

          <div>
            <CustomDropdown label="Featured">
              {sortOptions.map((item, i) => (
                <div
                  key={i}
                  className="px-4 py-2 cursor-pointer hover:bg-gray-100"
                  onClick={() => console.log("Selected:", item)}
                >
                  {item}
                </div>
              ))}
            </CustomDropdown>
          </div>
        </div>

        {/* Grid Product */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {product.map((item) => {
            return (
              <div key={item.id} className="relative group">
                {/* Discount */}
                {item.discount > 0 && (
                  <div className="absolute text-xs font-medium text-white bg-red-500 z-20 left-3 top-3 px-2 py-1">
                    {item.discount}% OFF
                  </div>
                )}

                {/* Wishlist */}
                <button className="absolute z-20 right-3 top-3 hover:scale-105 transition">
                  <svg
                    width="21"
                    height="21"
                    viewBox="0 0 21 21"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-7 h-7"
                  >
                    <path
                      d="M14.0066 3.625C11.4706 3.625 10.2206 6.125 10.2206 6.125C10.2206 6.125 8.97061 3.625 6.43468 3.625C4.37374 3.625 2.74171 5.34922 2.72061 7.40664C2.67765 11.6773 6.1085 14.7145 9.86905 17.2668C9.97273 17.3373 10.0952 17.3751 10.2206 17.3751C10.346 17.3751 10.4685 17.3373 10.5722 17.2668C14.3323 14.7145 17.7632 11.6773 17.7206 7.40664C17.6995 5.34922 16.0675 3.625 14.0066 3.625Z"
                      stroke="black"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>

                {/* Gambar Default + Hover */}
                <div className="relative group w-full h-[450px] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="absolute w-full h-full object-cover transition-opacity duration-300 group-hover:opacity-0"
                  />
                  <img
                    src={item.image2}
                    alt={`${item.name} hover`}
                    className="absolute w-full h-full object-cover transition-opacity duration-300 opacity-0 group-hover:opacity-100"
                  />
                </div>

                <div className="mt-3">
                  <h3 className="text-lg font-semibold">{item.name}</h3>
                  <div className="flex items-center gap-2">
                    <p className="text-sm line-through text-gray-400">
                      Rp {item.price.toLocaleString("id-ID")}
                    </p>
                    <p className="font-medium text-black">
                      Rp{" "}
                      {(item.price * (1 - item.discount / 100)).toLocaleString(
                        "id-ID"
                      )}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </Layout>
  );
};

export default ListProduct;
