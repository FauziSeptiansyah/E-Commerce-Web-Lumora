"use client";

import { AccordionItem, Sheet } from "@/components/ui";
import { Menu } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { Link } from "@/i18n/navigation";
import { LocaleSwitcher } from "./locale-switcher";
import type { MenuEntry } from "@/components/layout/types/menu";
import { NAV_LINKS } from "@/components/layout/navigation/nav-links";

export function MobileMenu({ menu }: { menu: MenuEntry[] }) {
  const t = useTranslations("nav");
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <Sheet open={open} onOpenChange={setOpen} title={t("menu")} closeLabel={t("close")}
      trigger={<button type="button" className="-ml-2 grid size-11 place-items-center lg:hidden" aria-label={t("menu")}><Menu className="size-5" /></button>}>
      <nav aria-label={t("primary")} className="flex flex-col">
        {menu.map((entry) =>
          entry.links ? (
            <AccordionItem key={entry.key} title={t(entry.key)}>
              <ul>
                {entry.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} onClick={close} className="block py-3">{t(link.label)}</Link>
                  </li>
                ))}
              </ul>
            </AccordionItem>
          ) : (
            <Link key={entry.key} href={entry.href} onClick={close} className="border-b border-line py-3 text-sm font-semibold">{t(entry.key)}</Link>
          ),
        )}
        {NAV_LINKS.map((link) => (
          <Link key={link.key} href={link.href} onClick={close} className="border-b border-line py-3 text-sm font-semibold">{t(link.key)}</Link>
        ))}
      </nav>
      <div className="mt-auto pt-6"><LocaleSwitcher /></div>
    </Sheet>
  );
}
