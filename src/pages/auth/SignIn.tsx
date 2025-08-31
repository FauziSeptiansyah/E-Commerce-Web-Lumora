import { brand } from "../../utils/data";

export default function SignIn() {
  return (
    <div className="min-h-screen bg-white text-black">
      {/* Logo */}
      <div className="flex py-5 text-center border-b border-gray-200 justify-center items-center">
        <img src={brand.image} alt="Lumora" className="w-auto" />
      </div>

      {/* Content */}
      <div className="grid grid-cols-1 md:grid-cols-2">
        {/* Sign In */}
        <div className="flex flex-col items-center justify-center px-6 py-20">
          <div className="w-full max-w-sm">
            <h2 className="text-2xl font-medium mb-6 text-center">Sign In</h2>
            <form className="space-y-4">
              {/* Email */}
              <input
                type="email"
                placeholder="Email"
                className="w-full border border-gray-400 px-4 py-3 text-sm focus:outline-none focus:ring focus:ring-black"
              />

              {/* Password */}
              <input
                type="password"
                placeholder="Password"
                className="w-full border border-gray-400 px-4 py-3 text-sm focus:outline-none focus:ring focus:ring-black"
              />

              {/* Submit */}
              <button
                type="submit"
                className="w-full bg-black text-white py-3 font-medium mt-2"
              >
                Sign In
              </button>
            </form>
          </div>
        </div>

        {/* New User */}
        <div className="flex flex-col items-center justify-center px-6 py-20 border-t md:border-t-0 md:border-l border-gray-200">
          <div className="max-w-sm text-center">
            <h2 className="text-2xl font-medium mb-4">New User</h2>
            <p className="text-sm text-gray-600 mb-2">
              Not yet part of Lumora? Register here to join us.
            </p>
            <p className="text-sm text-gray-600 mb-6">
              Fill in your details and enjoy an elegant, seamless shopping
              experience with Lumora.
            </p>
            <button
              type="submit"
              className="w-full bg-black text-white py-3 font-medium mt-2"
            >
              CREATE AN ACCOUNT
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
