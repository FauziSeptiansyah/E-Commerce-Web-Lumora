"use client";

import type { Store } from "@lumora/types";
import { Container, SectionHeading } from "@lumora/ui";
import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useRef, useState, type PointerEvent } from "react";
import { Link } from "@/i18n/navigation";

/** With a mouse, a photo of the hovered store trails the cursor. */
export function StoreList({ stores }: { stores: Store[] }) {
  const t = useTranslations("home");
  const preview = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState<Store | null>(null);
  const move = (event: PointerEvent) => {
    if (preview.current) preview.current.style.transform = `translate(${event.clientX + 24}px, ${event.clientY - 140}px)`;
  };

  return (
    <Container className="py-16 md:py-28">
      <SectionHeading title={t("storesTitle")} />
      <ul className="border-t border-line" onPointerMove={move} onPointerLeave={() => setHovered(null)}>
        {stores.map((store) => (
          <li key={store.id} className="border-b border-line">
            <Link href="/stores" onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(store)} className="grid grid-cols-[72px_1fr] items-center gap-x-4 py-5 transition-[padding] duration-500 md:grid-cols-[1fr_1.4fr_auto] md:py-7 md:hover:pl-4">
              <Image src={store.image} alt="" sizes="72px" className="row-span-2 h-[90px] w-[72px] rounded-xl object-cover md:hidden" />
              <span className="font-serif text-3xl md:text-5xl">{store.name}</span>
              <span className="text-sm text-muted">{store.address}</span>
              <ArrowRight aria-hidden className="hidden size-5 md:block" />
            </Link>
          </li>
        ))}
      </ul>
      <div ref={preview} aria-hidden className={`pointer-events-none fixed left-0 top-0 z-30 hidden aspect-[3/4] w-60 overflow-hidden rounded-2xl transition-opacity duration-300 md:block ${hovered ? "opacity-100" : "opacity-0"}`}>
        {hovered && <Image src={hovered.image} alt="" fill sizes="240px" className="object-cover" />}
      </div>
    </Container>
  );
}
