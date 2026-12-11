"use client";

import { cn } from "@/components/ui";
import { Gift, Heart, House, LifeBuoy, LogOut, Package, User } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { signOut } from "@/features/auth/actions";

const links = [
  { key: "profile", href: "/account", icon: User },
  { key: "addresses", href: "/address-book", icon: House },
  { key: "wishlist", href: "/wishlist", icon: Heart },
  { key: "orders", href: "/order-status", icon: Package },
  { key: "vouchers", href: "/gift-card-voucher", icon: Gift },
  { key: "support", href: "/support", icon: LifeBuoy },
] as const;

/** Horizontal tabs on phones, sidebar from md up. */
export function AccountNav() {
  const t = useTranslations("account");
  const pathname = usePathname();
  const item = "flex min-h-12 shrink-0 items-center gap-2 border-b-2 text-sm md:gap-3 md:border-b md:border-line";
  return (
    <nav aria-label={t("menu")} className="-mx-4 flex gap-5 overflow-x-auto border-b border-line px-4 md:mx-0 md:flex-col md:gap-0 md:border-0 md:px-0">
      {links.map(({ key, href, icon: Icon }) => {
        const active = pathname.startsWith(href);
        return (
          <Link key={key} href={href} aria-current={active ? "page" : undefined}
            className={cn(item, active ? "border-ink font-bold md:border-ink" : "border-transparent text-muted")}>
            <Icon className="size-4" />{t(key)}
          </Link>
        );
      })}
      <form action={signOut} className="contents">
        <button type="submit" className={cn(item, "border-transparent text-danger")}><LogOut className="size-4" />{t("logout")}</button>
      </form>
    </nav>
  );
}
