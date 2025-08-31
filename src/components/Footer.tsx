import { brand } from "../utils/data";
import OutlineHoverButton from "./OutlineHoverButton";

const Footer = () => {
  const brandImage = brand.find((item) => item.id === 1)?.image;
  const brandImage2 = brand.find((item) => item.id === 2)?.image;

  return (
    <footer className="px-6">
      <div className="max-w-7xl mx-auto grid gap-10 md:grid-cols-3 grid-cols-1">
        {/* Logo dan alamat */}
        <div className="space-y-4">
          {brandImage && (
            <img src={brandImage} alt="Lumora" className="w-auto" />
          )}
          <p className="text-sm leading-relaxed">
            Lumora Fashion Store
            <br />
            SCBD Lot 8, District 8 Tower B – 10th Floor, Unit 1007,
            <br />
            Jl. Jend. Sudirman Kav. 52-53, 12190 Jakarta, Indonesia
            <br />
            +62 21 5798 4567
          </p>
        </div>

        <div className="grid grid-cols-3 gap-5">
          {/* Shop */}
          <div>
            <h6 className="text-lg font-semibold mb-3">Shop</h6>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:underline">
                  Men's
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  Women's
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  Popular
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  New in
                </a>
              </li>
            </ul>
          </div>

          {/* Lumora */}
          <div>
            <h6 className="text-lg font-semibold mb-3">Lumora</h6>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:underline">
                  About
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  Store
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  Campaign
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  Collection
                </a>
              </li>
            </ul>
          </div>

          {/* Help */}
          <div>
            <h6 className="text-lg font-semibold mb-3">Help</h6>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:underline">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  Terms & Conditions
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="space-y-4">
          <h6 className="text-lg font-semibold">Newsletter</h6>
          <p className="text-sm">
            Join our newsletter for exclusive updates and offers.
          </p>
          <div className="flex items-center">
            <input
              type="email"
              placeholder="Email address"
              className="w-full px-4 py-2 text-black border border-gray-400 focus:outline-none"
            />
            <OutlineHoverButton>Submit</OutlineHoverButton>
          </div>
        </div>
      </div>

      {/* Copyright (optional) */}
      <div className="mt-8 pt-6 text-center text-sm text-gray-400">
        {brandImage2 && (
          <img
            src={brandImage2}
            alt="Lumora"
            className="w-auto flex mx-auto justify-center items-center"
          />
        )}
      </div>
    </footer>
  );
};

export default Footer;
