import { brand } from "../../utils/data";

export default function NewPass() {
  return (
    <div className="min-h-screen bg-white text-black font-manrope">
      {/* Logo */}
      <div className="flex py-5 justify-center border-b border-gray-200">
        <img src={brand.image} alt="Lumora" className="w-auto h-8" />
      </div>

      {/* Content */}
      <div className="flex flex-col justify-center items-center px-6 py-10">
        <div className="w-full max-w-md">
          <h2 className="text-2xl font-medium mb-6 text-center">New Password</h2>
          <span className="text-xs text-gray-500">Enter the new password you want to use</span>
          <form className="space-y-4">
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
