import { Layout } from "../layout/Layout";
import { privacyPolicy } from "../utils/data";

const PrivacyPolicy = () => {
  return (
    <Layout>
      <section className="max-w-7xl mx-auto px-4">
        {/* Content */}
        <div className="max-w-5xl justify-center items-center mx-auto py-20">
          <div className="container">
            <h1 className="text-center text-3xl font-bold text-neutral-900 mb-12">
              {privacyPolicy.title}
            </h1>

            <div className="space-y-10">
              {privacyPolicy.sections.map((section, index) => (
                <div key={index}>
                  <h2 className="text-xl font-semibold text-neutral-800 mb-2">
                    {section.heading}
                  </h2>
                  <ul className="list-disc pl-5 space-y-2 text-neutral-700">
                    {section.content.map((point, i) => (
                      <li key={i}>{point}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default PrivacyPolicy;
