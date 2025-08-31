import { Layout } from "../layout/Layout";
import {
  accountIcon,
  homeIcon,
  heartIcon,
  packageIcon,
  voucherIcon,
  exitIcon,
} from "../utils/dataSvg";
import VoucherCard from "../components/VoucherCard";

export default function ListVoucher() {
  return (
    <Layout>
      <div className="relative">
        {/* Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 max-w-7xl mx-auto">
          {/* List Page */}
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

          {/* List Voucher */}
          <div className="flex flex-col items-center justify-center px-6 py-20">
            <div className="w-full">
              <VoucherCard />
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
