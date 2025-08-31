import { brand } from "../../utils/data";

export default function SignUp() {
  return (
    <div className="min-h-screen bg-white text-black font-manrope">
      {/* Logo */}
      <div className="flex py-5 justify-center border-b border-gray-200">
        <img src={brand.image} alt="Lumora" className="w-auto h-8" />
      </div>

      {/* Content */}
      <div className="flex flex-col justify-center items-center px-6 py-10">
        <div className="w-full max-w-md">
          <h2 className="text-2xl font-medium mb-6 text-center">Sign Up</h2>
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

                {/* Password */}
                <input
                  type="password"
                  placeholder="Password"
                  className="w-full border border-gray-400 px-4 py-3 text-sm focus:outline-none focus:ring focus:ring-black"
                />
                
                {/* Re-Password */}
                <input
                  type="password"
                  placeholder="Re-Password"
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
                  Continue
                </button>
              </form>
        </div>
      </div>
    </div>
  );
}
