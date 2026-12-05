"use client";

import { ChevronDown } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { NavigationMenu } from "radix-ui";
import { Link } from "@/i18n/navigation";
import type { MenuEntry } from "@/components/layout/types/menu";

const top = "flex h-16 items-center gap-1 text-xs font-semibold uppercase tracking-wider hover:text-accent data-[state=open]:text-accent";

/** Desktop navigation. Opens on hover, click or keyboard; Radix handles focus and Escape. */
export function MegaMenu({ menu }: { menu: MenuEntry[] }) {
  const t = useTranslations("nav");
  return (
    <NavigationMenu.Root aria-label={t("primary")} delayDuration={100} className="hidden lg:block">
      <NavigationMenu.List className="flex gap-5">
        {menu.map((entry) => (
          <NavigationMenu.Item key={entry.key}>
            {entry.links ? (
              <>
                <NavigationMenu.Trigger className={`group ${top}`}>
                  {t(entry.key)}
                  <ChevronDown aria-hidden className="size-3 transition-transform group-data-[state=open]:rotate-180" />
                </NavigationMenu.Trigger>
                <NavigationMenu.Content>
                  <div className="mx-auto grid max-w-7xl grid-cols-[14rem_1fr] gap-10 px-8 py-8">
                    <div>
                      <p className="mb-3 font-serif text-2xl">{t(entry.key)}</p>
                      <ul>
                        {entry.links.map((link) => (
                          <li key={link.label}>
                            <NavigationMenu.Link asChild>
                              <Link href={link.href} className="block py-2 text-sm text-muted hover:text-ink">{t(link.label)}</Link>
                            </NavigationMenu.Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <ul className="grid max-w-3xl grid-cols-3 gap-4">
                      {entry.features?.map((feature) => (
                        <li key={feature.title}>
                          <NavigationMenu.Link asChild>
                            <Link href={feature.href} className="group/card block">
                              <span className="relative block aspect-[4/5] overflow-hidden bg-sand">
                                <Image src={feature.image} alt="" fill sizes="250px" className="object-cover transition-transform duration-500 group-hover/card:scale-[1.04]" />
                              </span>
                              <span className="mt-2 block text-sm">{feature.title}</span>
                            </Link>
                          </NavigationMenu.Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </NavigationMenu.Content>
              </>
            ) : (
              <NavigationMenu.Link asChild>
                <Link href={entry.href} className={top}>{t(entry.key)}</Link>
              </NavigationMenu.Link>
            )}
          </NavigationMenu.Item>
        ))}
      </NavigationMenu.List>
      {/* Positioned against the sticky header, so the panel spans the full width. */}
      <div className="absolute inset-x-0 top-full">
        <NavigationMenu.Viewport className="max-h-[calc(100dvh-4rem)] w-full overflow-y-auto border-b border-line bg-canvas shadow-lg" />
      </div>
    </NavigationMenu.Root>
  );
}
