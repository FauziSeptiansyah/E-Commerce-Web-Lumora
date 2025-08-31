import { Layout } from "../layout/Layout";
import { store } from "../utils/data";
import { pinLockationIcon } from "../utils/dataSvg";

const Stores = () => {
  return (
    <Layout>
      <section className="max-w-7xl mx-auto px-4">
        {/* Link Page */}
        <div className="flex mb-2">
          <a href="/" className="text-xs">
            Home
          </a>
          <span className="text-xs mx-2">/</span>
          <span className="text-xs underline">Stores</span>
        </div>

        {/* Header Section */}
        <div className="my-10 justify-center text-center">
          <h1 className="text-3xl font-medium uppercase">Stores</h1>
        </div>

        {/* Grid Product */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-8">
          {store.map((item) => {
            return (
              <div key={item.id} className="relative group">
                {/* Gambar Default + Hover */}
                <div className="relative aspect-square w-full">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover absolute top-0 left-0"
                  />
                </div>

                <div className="mt-3">
                  <h3 className="text-xl font-semibold">{item.title}</h3>
                  <div className="items-center mt-2 space-y-4">
                    <div>
                      <p className="text-sm font-semibold">{item.location}</p>
                      <p className="text-sm max-w-xs">{item.address}</p>
                    </div>
                    <p className="text-sm">{item.phone}</p>
                    <div>
                      <p className="text-sm font-semibold">Hours</p>
                      <p className="text-sm">{item.hours[0]}</p>
                      <p className="text-sm">{item.hours[1]}</p>
                    </div>
                    <button className="flex gap-2">
                      {pinLockationIcon.svg && (
                        <div
                          dangerouslySetInnerHTML={{
                            __html: pinLockationIcon.svg,
                          }}
                        />
                      )}
                      <span className="text-sm font-semibold">

                      GET DIRECTION
                      </span>
                    </button>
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

export default Stores;
