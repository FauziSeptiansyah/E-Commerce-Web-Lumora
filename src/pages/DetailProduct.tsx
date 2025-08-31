// src/pages/ListProduct.tsx
import FillOnHoverButton from "../components/FillOnHoverButton";
import OutlineHoverButton from "../components/OutlineHoverButton";
import { Layout } from "../layout/Layout";
import { product } from "../utils/data";

const DetailProduct = () => {
  const topProducts = product.slice(0, 4);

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
          <span className="text-xs mx-2">/</span>
          <span className="text-xs underline">Lorem Ipsum 1</span>
        </div>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Left: Gambar Produk */}
          <div className="md:col-span-2 w-full ">
            <img
              src={product[0].image}
              alt="Product"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right: Detail Produk */}
          <div className="space-y-6">
            <div className="space-y-4">
              {/* Discount */}
              <div>
                {product[0].discount > 0 && (
                  <div className="text-xs font-medium text-white bg-red-500 px-2 py-1 w-fit">
                    {product[0].discount}% OFF
                  </div>
                )}
              </div>

              {/* Produk */}
              <div className="space-y-2">
                <h3 className="tect-lg font-semibold">{product[0].name}</h3>
                <div className="flex items-center gap-2">
                  <p className="text-sm line-through text-zinc-700">
                    Rp {product[0].price.toLocaleString("id-ID")}
                  </p>
                  <p className="font-medium text-black">
                    Rp{" "}
                    {(
                      product[0].price *
                      (1 - product[0].discount / 100)
                    ).toLocaleString("id-ID")}
                  </p>
                </div>
              </div>

              {/* Color */}
              <div className="space-y-2">
                <p className="text-sm mb-1 uppercase">
                  Color <span className="font-semibold uppercase">Black</span>
                </p>
                <img
                  src={product[0].image2}
                  alt="Product"
                  className="w-10 h-10 border border-black p-1"
                />
              </div>

              {/* size */}
              <div>
                <p className="text-sm mb-1 uppercase">
                  size <span className="font-semibold uppercase">xs</span>
                </p>
                <div className="flex gap-2">
                  <button className="border w-10 h-10 text-xs uppercase text-center">
                    XS
                  </button>
                  <button className="border w-10 h-10 text-xs uppercase text-center">
                    S
                  </button>
                  <button className="border w-10 h-10 text-xs uppercase text-center">
                    M
                  </button>
                  <button className="border w-10 h-10 text-xs uppercase text-center">
                    L
                  </button>
                </div>
              </div>
            </div>

            {/* button action */}
            <div className="flex gap-2">
              <OutlineHoverButton className="flex-grow ytracking-widest text-sm py-3 font-medium">
                ADD TO CART
              </OutlineHoverButton>
              <FillOnHoverButton className="w-40 tracking-widest text-sm py-3 font-medium">
                BUY IT NOW
              </FillOnHoverButton>
            </div>

            {/* Wishlist */}
            <button className="flex gap-2 items-center">
              <div>
                <svg
                  width="21"
                  height="21"
                  viewBox="0 0 21 21"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-6 h-6"
                >
                  <path
                    d="M14.0066 3.625C11.4706 3.625 10.2206 6.125 10.2206 6.125C10.2206 6.125 8.97061 3.625 6.43468 3.625C4.37374 3.625 2.74171 5.34922 2.72061 7.40664C2.67765 11.6773 6.1085 14.7145 9.86905 17.2668C9.97273 17.3373 10.0952 17.3751 10.2206 17.3751C10.346 17.3751 10.4685 17.3373 10.5722 17.2668C14.3323 14.7145 17.7632 11.6773 17.7206 7.40664C17.6995 5.34922 16.0675 3.625 14.0066 3.625Z"
                    stroke="black"
                    stroke-width="1.4"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>
              <p className="text-md">Add to wishlist</p>
            </button>

            {/* Product Code*/}
            <div className="text-xs border w-fit p-1 text-zinc-700 font-semibold">
              #SP25BFAB019140L
            </div>

            {/* horizontal line */}
            <div className="w-full h-px bg-zinc-400 mx-auto" />

            {/* description of conditions */}
            <div className="mt-4 space-y-2">
              <div className="flex items-center gap-2">
                <div>
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M7.95856 14.4232L3.81689 10.2815L4.41189 9.68734L7.95856 13.234L15.5886 5.604L16.1827 6.199L7.95856 14.4232Z"
                      fill="black"
                    />
                  </svg>
                </div>
                <span className="text-xs text-zinc-700">
                  Free delivery and shipping over Rp.600.000
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div>
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 17 17"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M5.54578 11.4547C4.02244 9.92836 2.85094 8.0877 2.1132 6.06141C1.70732 4.95357 2.0792 3.73666 2.91361 2.90224L3.42999 2.38657C3.56881 2.24747 3.73371 2.13711 3.91524 2.06181C4.09676 1.98651 4.29136 1.94775 4.48788 1.94775C4.68441 1.94775 4.879 1.98651 5.06053 2.06181C5.24206 2.13711 5.40696 2.24747 5.54578 2.38657L6.7549 3.5957C6.89401 3.73452 7.00437 3.89942 7.07967 4.08095C7.15497 4.26247 7.19372 4.45707 7.19372 4.65359C7.19372 4.85012 7.15497 5.04472 7.07967 5.22624C7.00437 5.40777 6.89401 5.57267 6.7549 5.71149L6.4574 6.00899C6.33832 6.12805 6.24386 6.26939 6.17941 6.42496C6.11497 6.58053 6.08179 6.74727 6.08179 6.91566C6.08179 7.08405 6.11497 7.25079 6.17941 7.40635C6.24386 7.56192 6.33832 7.70327 6.4574 7.82232L9.17741 10.543C9.29646 10.6621 9.43781 10.7566 9.59338 10.821C9.74894 10.8855 9.91568 10.9186 10.0841 10.9186C10.2525 10.9186 10.4192 10.8855 10.5748 10.821C10.7303 10.7566 10.8717 10.6621 10.9907 10.543L11.2889 10.2455C11.4278 10.1064 11.5927 9.99607 11.7742 9.92077C11.9557 9.84547 12.1503 9.80671 12.3468 9.80671C12.5434 9.80671 12.738 9.84547 12.9195 9.92077C13.101 9.99607 13.2659 10.1064 13.4047 10.2455L14.6139 11.4547C14.753 11.5935 14.8633 11.7584 14.9386 11.9399C15.0139 12.1214 15.0527 12.316 15.0527 12.5126C15.0527 12.7091 15.0139 12.9037 14.9386 13.0852C14.8633 13.2667 14.753 13.4316 14.6139 13.5704L14.0982 14.0861C13.2638 14.9212 12.0469 15.2931 10.939 14.8872C8.91274 14.1495 7.07207 12.978 5.54578 11.4547Z"
                      stroke="black"
                      stroke-opacity="0.7"
                      stroke-linejoin="round"
                    />
                  </svg>
                </div>
                <span className="text-xs text-zinc-700">
                  Need help or advice? Call Us
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div>
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M14.6668 5.26687C14.0559 4.65139 13.3288 4.16351 12.5276 3.8316C11.7265 3.4997 10.8673 3.3304 10.0002 3.33354C8.84087 3.33467 7.70223 3.64037 6.69825 4.22002C5.69428 4.79967 4.86023 5.63293 4.27961 6.63634C3.699 7.63976 3.39221 8.77811 3.38997 9.9374C3.38772 11.0967 3.6901 12.2362 4.26683 13.2419L3.3335 16.6669L6.8335 15.7502C7.79955 16.2889 8.88576 16.5755 9.99183 16.5835C11.7499 16.5836 13.4368 15.8892 14.6854 14.6516C15.9339 13.4139 16.6431 11.7332 16.6585 9.97521C16.6526 9.09796 16.4737 8.2305 16.1319 7.42254C15.7901 6.61459 15.2923 5.88204 14.6668 5.26687ZM10.0002 15.4419C9.01501 15.4417 8.04799 15.1769 7.20016 14.6752L7.00016 14.5502L4.92516 15.1002L5.47516 13.0752L5.34183 12.8669C4.63287 11.7224 4.36828 10.3577 4.59818 9.03123C4.82808 7.70476 5.53651 6.50867 6.58925 5.66956C7.64199 4.83045 8.96594 4.40659 10.3103 4.47828C11.6546 4.54997 12.926 5.11222 13.8835 6.05854C14.9302 7.08203 15.5293 8.4781 15.5502 9.94187C15.537 11.4051 14.9464 12.804 13.907 13.834C12.8676 14.8641 11.4635 15.4419 10.0002 15.4419ZM13.0085 11.3252C12.8418 11.2419 12.0335 10.8419 11.8835 10.7919C11.7335 10.7419 11.6168 10.7085 11.5085 10.8752C11.3455 11.0986 11.1702 11.3128 10.9835 11.5169C10.8918 11.6335 10.7918 11.6419 10.6252 11.5169C9.67494 11.1414 8.88324 10.4497 8.3835 9.55854C8.2085 9.26687 8.55016 9.28354 8.86683 8.65854C8.89021 8.61348 8.90241 8.56347 8.90241 8.51271C8.90241 8.46195 8.89021 8.41193 8.86683 8.36687C8.86683 8.28354 8.49183 7.46687 8.3585 7.14187C8.22516 6.81687 8.09183 6.86687 7.9835 6.85854H7.6585C7.5742 6.85929 7.49106 6.8783 7.41481 6.91426C7.33857 6.95023 7.27102 7.00229 7.21683 7.06687C7.03028 7.24901 6.88473 7.46885 6.78989 7.7117C6.69505 7.95456 6.65309 8.21485 6.66683 8.47521C6.7181 9.09883 6.95299 9.69329 7.34183 10.1835C8.05229 11.2464 9.02543 12.1076 10.1668 12.6835C10.7656 13.0331 11.4614 13.1793 12.1502 13.1002C12.3795 13.0547 12.5967 12.9614 12.7877 12.8265C12.9786 12.6915 13.139 12.5179 13.2585 12.3169C13.3702 12.0718 13.405 11.7988 13.3585 11.5335C13.2835 11.4502 13.1752 11.4085 13.0085 11.3252Z"
                      fill="black"
                      fill-opacity="0.7"
                    />
                  </svg>
                </div>
                <span className="text-xs text-zinc-700">
                  WhatsApp +62 812-3456-789
                </span>
              </div>
              <span className="text-xs text-zinc-700">
                We offer costum sleeve and lenght adjustments* at no extra cost.
                Sleeves and lenghts can be shortened or lengthened as needed
              </span>
            </div>

            {/* horizontal line */}
            <div className="w-full h-px bg-zinc-400 mx-auto" />

            {/* produxt related by type */}
            <div className="mt-8">
              <h3 className="text-md font-semibold mb-4">Style it with</h3>

              {/* Ambil produk dengan id 1 */}
              {product.find((item) => item.id === 1) && (
                <div className="grid grid-cols-2 gap-4">
                  <div className="group">
                    {/* Gambar utama dan hover */}
                    <div className="relative aspect-[2/3] w-full overflow-hidden">
                      <img
                        src={product.find((item) => item.id === 1)!.image}
                        alt={product.find((item) => item.id === 1)!.name}
                        className="w-full h-full object-cover transition-opacity duration-300 group-hover:opacity-0 absolute top-0 left-0"
                      />
                      <img
                        src={product.find((item) => item.id === 1)!.image2}
                        alt={`${
                          product.find((item) => item.id === 1)!.name
                        } hover`}
                        className="w-full h-full object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100 absolute top-0 left-0"
                      />
                    </div>

                    {/* Informasi produk */}
                    <div className="mt-3">
                      <h3 className="text-sm font-semibold truncate">
                        {product.find((item) => item.id === 1)!.name}
                      </h3>
                      <div className="items-center gap-2">
                        {/* Tombol + */}
                        <FillOnHoverButton className="border-gray-300 flex justify-center items-center h-8 w-full text-md">
                          +
                        </FillOnHoverButton>

                        <p className="text-sm line-through text-gray-400">
                          Rp{" "}
                          {product
                            .find((item) => item.id === 1)!
                            .price.toLocaleString("id-ID")}
                        </p>
                        <p className="text-sm font-semibold text-black">
                          Rp{" "}
                          {(
                            product.find((item) => item.id === 1)!.price *
                            (1 -
                              product.find((item) => item.id === 1)!.discount /
                                100)
                          ).toLocaleString("id-ID")}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* horizontal line */}
            <div className="w-full h-px bg-zinc-400 mx-auto" />
          </div>
        </section>

        {/* Accordion: Detail, Size Chart, Delivery */}
        <section className="mx-auto mt-2">
          <div className="flex justify-between items-center">
            <p className="text-md font-semibold py-4">Detail</p>
            <div>
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M6.24992 7.91683L10.4166 12.0835L14.5833 7.91683"
                  stroke="black"
                  stroke-opacity="0.7"
                  stroke-width="1.25"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </div>
          </div>
          {/* horizontal line */}
          <div className="w-full h-px bg-zinc-400 mx-auto" />
          <div className="flex justify-between items-center">
            <p className="text-md font-semibold py-4">Size Chart</p>
            <div>
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M6.24992 7.91683L10.4166 12.0835L14.5833 7.91683"
                  stroke="black"
                  stroke-opacity="0.7"
                  stroke-width="1.25"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </div>
          </div>
          {/* horizontal line */}
          <div className="w-full h-px bg-zinc-400 mx-auto" />
          <div className="flex justify-between items-center">
            <p className="text-md font-semibold py-4">Delivery & Returns</p>
            <div>
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M6.24992 7.91683L10.4166 12.0835L14.5833 7.91683"
                  stroke="black"
                  stroke-opacity="0.7"
                  stroke-width="1.25"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </div>
          </div>
          {/* horizontal line */}
          <div className="w-full h-px bg-zinc-400 mx-auto" />
        </section>

        {/* Top Products */}
        <section className="max-w-7xl mb-10 mx-auto mt-10">
          <h2 className="text-3xl font-semibold mb-6 uppercase">
            You Might Also Like
          </h2>
          <div className="grid gap-4 grid-cols-2 md:grid-cols-4">
            {topProducts.map((item) => (
              <div key={item.id} className="relative">
                {/* Gambar Default + Hover */}
                <div className="relative group w-full h-92 overflow-hidden">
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

                {/* Detail Produk */}
                <div className="mt-3">
                  <h3 className="text-lg font-semibold">{item.name}</h3>
                  <div className="flex items-center gap-2">
                    <p className="text-sm line-through text-zinc-400">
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
            ))}
          </div>
        </section>
      </section>
    </Layout>
  );
};

export default DetailProduct;
