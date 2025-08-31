import { Layout } from "../layout/Layout";
import { about } from "../utils/data";

const About = () => {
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

        {/* Content */}
        <div className="justify-center items-center space-y-2">
          <div className="grid grid-cols-2 gap-x-4">
            <div>
                <h1>ABOUT LUMORA</h1>
                {about.description.map((desc, index) => (
                <p key={index} className="text-sm mb-4 text-justify">
                  {desc}
                </p>
              ))}
            </div>
            <div>
              <img src={about.image} alt="Lumora" className="w-auto" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-x-4">
            <div>
              <img src={about.image2} alt="Lumora" className="w-auto" />
            </div>
            <div>
                <img src={about.brand} alt="" />
                {about.tagline}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
