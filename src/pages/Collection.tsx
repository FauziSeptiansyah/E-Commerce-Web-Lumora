import { Layout } from "../layout/Layout";
import { collection } from "../utils/data";

const Collection = () => {
  return (
    <Layout>
      <section className="max-w-7xl mx-auto px-4">
        {/* Link Page */}
        <div className="flex mb-2">
          <a href="/" className="text-xs">
            Home
          </a>
          <span className="text-xs mx-2">/</span>
          <span className="text-xs underline">Collection</span>
        </div>

        {/* Header Section */}
        <div className="my-10">
          <h1 className="text-3xl font-medium uppercase">Collection</h1>
        </div>


        {/* Grid collection */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-8">
          {collection.map((item) => {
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
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </Layout>
  );
};

export default Collection;
