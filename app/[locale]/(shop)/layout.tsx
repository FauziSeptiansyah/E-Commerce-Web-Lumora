import { getTranslations } from "next-intl/server";
import type { ReactNode } from "react";
import { CartDrawer } from "@/features/cart/components/cart-drawer";
import { listProducts } from "@/features/catalog/services/catalog-service";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { QuickView } from "@/features/catalog/components/quick-view";
import { initPage, type LocaleParams } from "@/lib/page";
import { BottomNav } from "@/components/layout/navigation/bottom-nav";
import { Footer } from "@/components/layout/footer/footer";
import { WishlistSync } from "@/features/wishlist/components/wishlist-sync";
import { Header } from "@/components/layout/header/header";

export default async function ShopLayout({ children, params }: LocaleParams & { children: ReactNode }) {
  await initPage({ params });
  const t = await getTranslations("nav");
  return (
    <div className="flex min-h-dvh flex-col pb-16 md:pb-0">
      <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-surface focus:p-3">{t("skip")}</a>
      <SmoothScroll />
      <WishlistSync />
      <QuickView products={await listProducts()} />
      <Header />
      <main id="content" className="flex-1 [&>div:last-child]:mb-16 md:[&>div:last-child]:mb-24">{children}</main>
      <Footer />
      <BottomNav />
      <CartDrawer products={await listProducts()} />
    </div>
  );
}
