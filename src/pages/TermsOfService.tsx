import { Layout } from "../layout/Layout";
import { termsOfService } from "../utils/data";

const TermsOfService = () => {
  return (
    <Layout>
      <section className="max-w-7xl mx-auto px-4">

        {/* Content */}
        <div className="max-w-5xl justify-center items-center mx-auto py-20">
          <h1 className="text-2xl md:text-3xl font-semibold text-neutral-900 mb-6">
            {termsOfService.title}
          </h1>

          {termsOfService.sections.map((section, index) => (
            <div key={index} className="mb-10">
              <h2 className="text-lg md:text-xl font-medium text-neutral-900 mb-2">
                {section.heading}
              </h2>
              <div className="space-y-2 text-sm md:text-base text-neutral-700 leading-relaxed">
                {section.content.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </Layout>
  );
};

export default TermsOfService;
