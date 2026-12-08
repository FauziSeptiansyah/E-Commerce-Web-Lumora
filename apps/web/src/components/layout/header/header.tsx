import { Container } from "@lumora/ui";
import { Heart, User } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { listProducts } from "@/features/catalog/services/catalog-service";
import { Link } from "@/i18n/navigation";
import { CartCount } from "./cart-count";
import { HeaderShell } from "./header-shell";
import { LocaleSwitcher } from "./locale-switcher";
import { MegaMenu } from "./mega-menu";
import { getMenu } from "@/components/layout/navigation/menu-data";
import { MobileMenu } from "./mobile-menu";
import { SearchDialog } from "./search-dialog";

const iconLink = "relative size-11 place-items-center";

export async function Header() {
  const t = await getTranslations("nav");
  const [menu, products] = await Promise.all([getMenu(), listProducts()]);
  return (
    <HeaderShell>
      <Container className="grid h-16 max-w-none md:px-[5vw] grid-cols-[1fr_auto_1fr] items-center">
        <div className="flex items-center">
          <MobileMenu menu={menu} />
          <MegaMenu menu={menu} />
        </div>
        <Link href="/" className="justify-self-center">
          <span className="-mr-[0.34em] font-serif text-xl !font-normal !tracking-[0.34em]">LUMORA</span>
        </Link>
        <div className="flex items-center justify-self-end">
          <div className="hidden md:block"><LocaleSwitcher /></div>
          <SearchDialog products={products} />
          <Link href="/account" className={`${iconLink} hidden md:grid`} aria-label={t("account")}><User className="size-5" /></Link>
          <Link href="/wishlist" className={`${iconLink} hidden md:grid`} aria-label={t("wishlist")}><Heart className="size-5" /></Link>
          <Link href="/cart" data-cart-target className="ml-2 hidden h-10 items-center gap-2 rounded-full bg-ink pl-4 pr-2 text-xs font-medium uppercase tracking-[0.1em] text-canvas transition-transform hover:-translate-y-0.5 md:flex">
            {t("bag")}<CartCount inline />
          </Link>
        </div>
      </Container>
    </HeaderShell>
  );
}
