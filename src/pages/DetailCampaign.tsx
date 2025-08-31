import { Layout } from "../layout/Layout";
import { campaign } from "../utils/data";

const DetailCampaign = () => {
  return (
    <Layout>
      <section className="max-w-7xl mx-auto px-4">
        {/* Link Page */}
        <div className="flex mb-2">
          <a href="/" className="text-xs underline">
            Home
          </a>
          <span className="text-xs mx-2">/</span>
          <span className="text-xs underline">Campaign</span>
          <span className="text-xs mx-2">/</span>
          <span className="text-xs">Lorem Ipsum</span>
        </div>

        <div className="mt-4">
          <h1 className="text-3xl font-medium mb-2">{campaign[0].title}</h1>
          <p className="text-xs text-gray-500 mb-2">04 July 2025</p>
          <p className="text-sm text-gray-700 leading-relaxed">
            {campaign[0].description}
          </p>
        </div>

        {/* Grid campaign */}
        <div className="mt-10">
          <img src={campaign[0].image} alt="" className="w-full h-[500px] object-cover" />
          <div className="grid grid-cols-2">
            <img
              src={campaign[0].image}
              alt=""
              className="w-full object-cover"
            />
            <img
              src={campaign[0].image}
              alt=""
              className="w-full object-cover"
            />
          </div>
          <img src={campaign[0].image} alt="" className="w-full h-[500px] object-cover" />
        </div>
      </section>
    </Layout>
  );
};

export default DetailCampaign;
