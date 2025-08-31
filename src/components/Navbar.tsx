import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { brand } from "../utils/data";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const brandImage = brand.find((item) => item.id === 1)?.image;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`w-full fixed top-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white/30 backdrop-blur-md shadow-md" : "bg-white"
      }`}
    >
      <div className="navbar text-black max-w-7xl mx-auto px-4 py-2">
        <div className="navbar-start gap-x-6 text-sm font-medium">
          <Link to="" className="uppercase">
            Mens
          </Link>
          <Link to="" className="uppercase">
            Womens
          </Link>
          <Link to="" className="uppercase">
            Collection
          </Link>
          <Link to="" className="uppercase">
            New In
          </Link>
        </div>
        <div className="navbar-center">
          <Link to="/">
            {brandImage && (
              <img src={brandImage} alt="Lumora" className="w-auto" />
            )}
          </Link>
        </div>
        <div className="navbar-end gap-x-6">
          <div>
            <svg
              width="21"
              height="21"
              viewBox="0 0 21 21"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M14.2981 14.6002L16.8648 17.1668M16.054 10.0835C16.054 11.7411 15.3955 13.3308 14.2234 14.5029C13.0513 15.675 11.4616 16.3335 9.80395 16.3335C8.14635 16.3335 6.55664 15.675 5.38454 14.5029C4.21244 13.3308 3.55396 11.7411 3.55396 10.0835C3.55396 8.42589 4.21244 6.83618 5.38454 5.66408C6.55664 4.49198 8.14635 3.8335 9.80395 3.8335C11.4616 3.8335 13.0513 4.49198 14.2234 5.66408C15.3955 6.83618 16.054 8.42589 16.054 10.0835Z"
                stroke="black"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </div>
          <div>
            <svg
              width="23"
              height="22"
              viewBox="0 0 23 22"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M14.6826 6.05625C14.6826 8.1475 12.9754 9.85375 10.8634 9.85375L10.8546 9.845C8.7514 9.845 7.0354 8.13875 7.0354 6.0475C7.0354 3.95625 8.7602 2.25 10.8634 2.25C12.9666 2.25 14.6826 3.965 14.6826 6.05625ZM13.3626 6.0475C13.3626 4.6825 12.245 3.5625 10.8634 3.5625C9.4906 3.5625 8.3642 4.6825 8.3642 6.0475C8.3642 7.4125 9.4906 8.5325 10.8634 8.5325C11.5255 8.53019 12.1599 8.26764 12.628 7.80211C13.0962 7.33658 13.3603 6.70585 13.3626 6.0475Z"
                fill="black"
              />
              <path
                d="M10.8018 11.1664C13.1514 11.1664 14.9906 11.8227 16.2666 13.1177V13.1089C18.0671 14.9342 18.0618 17.3492 18.0618 17.5049V17.5093C18.053 17.868 17.7626 18.1568 17.4018 18.1568H17.393C17.2183 18.1533 17.052 18.0816 16.9302 17.9571C16.8083 17.8327 16.7406 17.6655 16.7418 17.4918C16.7418 17.448 16.7418 15.453 15.3162 14.018C14.2954 12.9943 12.773 12.4693 10.8018 12.4693C8.8306 12.4693 7.3082 12.9943 6.2874 14.018C4.8618 15.4618 4.8618 17.4743 4.8618 17.4918C4.8618 17.8505 4.5714 18.1568 4.2106 18.1568C3.8938 18.1743 3.5418 17.8768 3.5418 17.518V17.5145C3.54092 17.3675 3.53476 14.9429 5.337 13.1168C6.613 11.8218 8.4522 11.1664 10.8018 11.1664Z"
                fill="black"
              />
            </svg>
          </div>
          <div>
            <svg
              width="21"
              height="21"
              viewBox="0 0 21 21"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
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
          <div>
            <svg
              width="21"
              height="21"
              viewBox="0 0 21 21"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M3.33903 17.6292C4.33903 18.8333 6.19903 18.8333 9.92069 18.8333H10.5207C14.2424 18.8333 16.1032 18.8333 17.1032 17.6292M3.33903 17.6292C2.33903 16.4242 2.68236 14.5958 3.36819 10.9375C3.85569 8.3375 4.09903 7.03667 5.02486 6.26833M17.1032 17.6292C18.1032 16.4242 17.7599 14.5958 17.074 10.9375C16.5865 8.3375 16.3424 7.03667 15.4165 6.26833M15.4165 6.26833C14.4915 5.5 13.1674 5.5 10.5215 5.5H9.91986C7.27403 5.5 5.95069 5.5 5.02486 6.26833"
                stroke="black"
                stroke-width="1.4"
              />
              <path
                d="M7.7207 5.49984V4.6665C7.7207 4.00346 7.98409 3.36758 8.45294 2.89874C8.92178 2.4299 9.55766 2.1665 10.2207 2.1665C10.8837 2.1665 11.5196 2.4299 11.9885 2.89874C12.4573 3.36758 12.7207 4.00346 12.7207 4.6665V5.49984"
                stroke="black"
                stroke-width="1.4"
                stroke-linecap="round"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
