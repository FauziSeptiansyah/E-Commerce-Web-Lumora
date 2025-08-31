import { Layout } from "../layout/Layout";
import {
  accountIcon,
  homeIcon,
  heartIcon,
  packageIcon,
  voucherIcon,
  exitIcon,
} from "../utils/dataSvg";

export default function Account() {
  return (
    <Layout>
      <div className="relative">
        {/* Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 max-w-7xl mx-auto">
          {/* Sign In */}
          <div className="flex flex-col items-center justify-center px-6 py-20">
            <div className="w-full">
              <div className="space-y-1">
                <h2 className="text-2xl font-medium">Hi, User</h2>
                <span className="text-xs text-gray-600">
                  Manage your account settings and personal information.
                </span>
              </div>

              {/* Page menu */}
              <section className="mt-2">
                <div className="flex gap-2 items-center">
                  <div>
                    {accountIcon.svg && (
                      <div
                        dangerouslySetInnerHTML={{ __html: accountIcon.svg }}
                      />
                    )}
                  </div>
                  <p className="text-md font-semibold py-4">Account</p>
                </div>
                {/* horizontal line */}
                <div className="w-full h-px bg-zinc-400 mx-auto" />
                <div className="flex gap-2 items-center">
                  <div>
                    {homeIcon.svg && (
                      <div dangerouslySetInnerHTML={{ __html: homeIcon.svg }} />
                    )}
                  </div>
                  <p className="text-md font-semibold py-4">Address book</p>
                </div>
                {/* horizontal line */}
                <div className="w-full h-px bg-zinc-400 mx-auto" />
                <div className="flex gap-2 items-center">
                  <div>
                    {heartIcon.svg && (
                      <div
                        dangerouslySetInnerHTML={{ __html: heartIcon.svg }}
                      />
                    )}
                  </div>
                  <p className="text-md font-semibold py-4">Wishlist</p>
                </div>
                {/* horizontal line */}
                <div className="w-full h-px bg-zinc-400 mx-auto" />
                <div className="flex gap-2 items-center">
                  <div>
                    {packageIcon.svg && (
                      <div
                        dangerouslySetInnerHTML={{ __html: packageIcon.svg }}
                      />
                    )}
                  </div>
                  <p className="text-md font-semibold py-4">My orders</p>
                </div>
                {/* horizontal line */}
                <div className="w-full h-px bg-zinc-400 mx-auto" />
                <div className="flex gap-2 items-center">
                  <div>
                    {voucherIcon.svg && (
                      <div
                        dangerouslySetInnerHTML={{ __html: voucherIcon.svg }}
                      />
                    )}
                  </div>
                  <p className="text-md font-semibold py-4">
                    Gift card & voucher
                  </p>
                </div>
                {/* horizontal line */}
                <div className="w-full h-px bg-zinc-400 mx-auto" />
                <div className="flex gap-2 items-center">
                  <div>
                    {exitIcon.svg && (
                      <div dangerouslySetInnerHTML={{ __html: exitIcon.svg }} />
                    )}
                  </div>
                  <p className="text-md font-semibold py-4 text-red-500">
                    Log out
                  </p>
                </div>
              </section>
            </div>
          </div>

          {/* Detail Account */}
          <div className="flex flex-col items-center justify-center px-6 py-20">
            <div className="w-full">
              <form className="space-y-4">
                {/* First & Last Name */}
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <input
                      type="text"
                      placeholder="First Name"
                      className="w-full border border-gray-400 px-4 py-3 text-sm focus:outline-none focus:ring focus:ring-black"
                    />
                  </div>
                  <div>
                    <input
                      type="text"
                      placeholder="Last Name"
                      className="w-full border border-gray-400 px-4 py-3 text-sm focus:outline-none focus:ring focus:ring-black"
                    />
                  </div>
                </div>

                {/* Email */}
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full border border-gray-400 px-4 py-3 text-sm focus:outline-none focus:ring focus:ring-black"
                />

                {/* Phone Number */}
                <input
                  type="text"
                  placeholder="Mobile number phone"
                  className="w-full border border-gray-400 px-4 py-3 text-sm focus:outline-none focus:ring focus:ring-black"
                />

                {/* Date of Birth */}
                <div>
                  <label className="block text-sm font-semibold uppercase mb-1">
                    Date of Birth
                  </label>
                  <span className="text-xs text-gray-500 mb-2 block">
                    You need to be 17 or over to use LUMORA
                  </span>
                  <div className="flex gap-2">
                    <select className="w-1/3 border border-gray-400 px-4 py-3 text-sm focus:outline-none focus:ring focus:ring-black">
                      <option>Day</option>
                      {[...Array(31)].map((_, i) => (
                        <option key={i}>{i + 1}</option>
                      ))}
                    </select>
                    <select className="w-1/3 border border-gray-400 px-4 py-3 text-sm focus:outline-none focus:ring focus:ring-black">
                      <option>Month</option>
                      {[
                        "January",
                        "February",
                        "March",
                        "April",
                        "May",
                        "June",
                        "July",
                        "August",
                        "September",
                        "October",
                        "November",
                        "December",
                      ].map((month, i) => (
                        <option key={i} value={month}>
                          {month}
                        </option>
                      ))}
                    </select>
                    <select className="w-1/3 border border-gray-400 px-4 py-3 text-sm focus:outline-none focus:ring focus:ring-black">
                      <option>Year</option>
                      {Array.from({ length: 100 }, (_, i) => 2025 - i).map(
                        (year) => (
                          <option key={year}>{year}</option>
                        )
                      )}
                    </select>
                  </div>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full bg-black text-white py-3 font-medium mt-2"
                >
                  Update
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
