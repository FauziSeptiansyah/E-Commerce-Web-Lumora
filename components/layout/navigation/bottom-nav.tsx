"use client";

import { cn } from "@/components/ui";
import { Heart, House, LayoutGrid, ShoppingBag, User } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { CartCount } from "@/components/layout/header/cart-count";

const items = [
  { key: "home", href: "/", icon: House },
  { key: "shop", href: "/product", icon: LayoutGrid },
  { key: "wishlist", href: "/wishlist", icon: Heart },
  { key: "cart", href: "/cart", icon: ShoppingBag },
  { key: "account", href: "/account", icon: User },
] as const;

/** Thumb-reachable primary navigation on phones. */
export function BottomNav() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  return (
    <nav aria-label={t("quick")} className="fixed inset-x-0 bottom-0 z-40 grid h-16 grid-cols-5 border-t border-line bg-surface pb-[env(safe-area-inset-bottom)] md:hidden">
      {items.map(({ key, href, icon: Icon }) => {
        const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
        return (
          <Link key={key} href={href} aria-current={active ? "page" : undefined}
            className={cn("relative flex flex-col items-center justify-center gap-1 text-[10px]", active ? "font-bold text-ink" : "text-muted")}>
            <span className="relative px-2" data-cart-target={key === "cart" || undefined}><Icon className="size-5" />{key === "cart" && <span className="absolute -top-1.5 right-0"><CartCount /></span>}</span>
            {t(key)}
          </Link>
        );
      })}
    </nav>
  );
}
