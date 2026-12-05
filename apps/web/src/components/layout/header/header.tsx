import { Container } from "@lumora/ui";
import { Heart, ShoppingBag, User } from "lucide-react";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import logo from "@/assets/images/logo.png";
import { listProducts } from "@/features/catalog/services/catalog-service";
import { Link } from "@/i18n/navigation";
import { CartCount } from "./cart-count";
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
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/90 backdrop-blur-md">
      <Container className="grid h-16 grid-cols-[1fr_auto_1fr] items-center">
        <div className="flex items-center">
          <MobileMenu menu={menu} />
          <MegaMenu menu={menu} />
        </div>
        <Link href="/" className="justify-self-center">
          <Image src={logo} alt="Lumora" priority className="h-7 w-auto md:h-9" />
        </Link>
        <div className="flex items-center justify-self-end">
          <div className="hidden md:block"><LocaleSwitcher /></div>
          <SearchDialog products={products} />
          <Link href="/account" className={`${iconLink} hidden md:grid`} aria-label={t("account")}><User className="size-5" /></Link>
          <Link href="/wishlist" className={`${iconLink} hidden md:grid`} aria-label={t("wishlist")}><Heart className="size-5" /></Link>
          <Link href="/cart" className={`${iconLink} hidden md:grid`} aria-label={t("cart")}><ShoppingBag className="size-5" /><CartCount /></Link>
        </div>
      </Container>
    </header>
  );
}
