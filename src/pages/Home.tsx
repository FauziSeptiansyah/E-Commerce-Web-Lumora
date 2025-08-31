// src/pages/Home.tsx
import { Layout } from "../layout/Layout";
import { banner, campaign, product } from "../utils/data";
import OutlineHoverButton from "../components/OutlineHoverButton";

const Home = () => {
  const firstBanner = banner.find((b) => b.id === 1);
  const secondBanner = banner.find((b) => b.id === 2);

  const topProducts = product.slice(0, 4);
  const bottomProducts = product.slice(4, 8);
  const topCampaigns = campaign.slice(0, 3);

  return (
    <Layout>
      {/* Banner 1 */}
      <section className="max-w-7xl mb-10 mx-auto">
        {firstBanner && (
          <img
            src={firstBanner.image}
            alt="Main Banner"
            className="w-full h-auto object-cover"
          />
        )}
      </section>

      {/* Top Products */}
      <section className="max-w-7xl mb-10 mx-auto">
        <h2 className="text-3xl font-semibold mb-6 uppercase">Best Seller</h2>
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

      {/* Campaign Section */}
      <section className="max-w-7xl mb-10 mx-auto">
        <h2 className="text-center text-2xl font-medium max-w-3xl mb-10 mx-auto">
          OUR TECHNICAL INNOVATION AND ELEVATED SILHOUETTES WERE MADE TO
          REDEFINE HOW YOU MOVE THROUGH THE WORLD.
        </h2>

        <div className="grid gap-4 md:grid-cols-3">
          {/* Left Image */}
          <div className="md:col-span-2">
            <img
              src={topCampaigns[0]?.image}
              alt={topCampaigns[0]?.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right Column */}
          <div className="flex flex-col gap-4">
            <img
              src={topCampaigns[1]?.image}
              alt={topCampaigns[1]?.title}
              className="w-full h-full object-cover"
            />
            <img
              src={topCampaigns[2]?.image}
              alt={topCampaigns[2]?.title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Banner 2 */}
      <section className="max-w-7xl mb-10 mx-auto">
        <h2 className="text-center text-2xl font-medium max-w-3xl mb-6 mx-auto">
          THE WORLDWIDE COLLECTION IS LIVE
        </h2>

        <div className="relative">
          {/* Image */}
          {secondBanner && (
            <img
              src={secondBanner.image}
              alt="Main Banner"
              className="w-full h-auto object-cover"
            />
          )}

          {/* Card Liquid */}
          <div className="absolute flex items-center w-full p-4 z-10 inset-y-0 left-0 sm:w-1/2">
            <div className="w-full h-full flex items-center justify-center bg-white/20 backdrop-blur-md border border-white/30 shadow-md">
              <div className="text-center max-w-md px-8 py-12">
                <p className="text-sm tracking-wide text-black/70 mb-2">
                  OUR EXCLUSIVE OFFER
                </p>
                <h3 className="text-3xl font-semibold mb-3">Early Access</h3>
                <p className="text-black/70 mb-5">
                  Join today for for free and get early access to drops,
                  members-only benefits &amp; so much more
                </p>
                <OutlineHoverButton>Join Now</OutlineHoverButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Products */}
      <section className="max-w-7xl mb-10 mx-auto">
        <h2 className="text-3xl font-semibold mb-6 uppercase">Best Seller</h2>
        <div className="grid gap-4 grid-cols-2 md:grid-cols-4">
          {bottomProducts.map((item) => (
            <div key={item.id}>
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
    </Layout>
  );
};

export default Home;
