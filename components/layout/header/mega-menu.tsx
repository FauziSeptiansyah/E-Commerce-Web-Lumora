"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";
import { NavigationMenu } from "radix-ui";
import { Link } from "@/i18n/navigation";
import type { MenuEntry } from "@/components/layout/types/menu";

// The underline grows from the left on hover and stays while the panel is open.
const top = "group flex h-16 items-center text-[13px] uppercase tracking-[0.06em]";
const label = "relative py-1 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-right after:scale-x-0 after:bg-current after:transition-transform after:duration-500 group-hover:after:origin-left group-hover:after:scale-x-100 group-data-[state=open]:after:scale-x-100";

/** Desktop navigation. Opens on hover, click or keyboard; Radix handles focus and Escape. */
export function MegaMenu({ menu }: { menu: MenuEntry[] }) {
  const t = useTranslations("nav");
  return (
    <NavigationMenu.Root aria-label={t("primary")} delayDuration={100} className="hidden lg:block">
      <NavigationMenu.List className="flex gap-4 xl:gap-7">
        {menu.map((entry) => (
          <NavigationMenu.Item key={entry.key}>
            {entry.links ? (
              <>
                <NavigationMenu.Trigger className={top}>
                  <span className={label}>{t(entry.key)}</span>
                </NavigationMenu.Trigger>
                <NavigationMenu.Content>
                  <div className="mx-auto grid max-w-[120rem] grid-cols-[14rem_1fr] gap-10 px-[5vw] py-8">
                    <div>
                      <p className="mb-3 font-serif text-4xl">{t(entry.key)}</p>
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
                              <span className="relative block aspect-[4/5] overflow-hidden rounded-2xl bg-sand">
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
                <Link href={entry.href} className={top}><span className={label}>{t(entry.key)}</span></Link>
              </NavigationMenu.Link>
            )}
          </NavigationMenu.Item>
        ))}
      </NavigationMenu.List>
      {/* Positioned against the sticky header, so the panel spans the full width. */}
      <div className="absolute inset-x-0 top-full">
        <NavigationMenu.Viewport className="max-h-[calc(100dvh-4rem)] w-full overflow-y-auto rounded-b-3xl bg-canvas shadow-xl" />
      </div>
    </NavigationMenu.Root>
  );
}
