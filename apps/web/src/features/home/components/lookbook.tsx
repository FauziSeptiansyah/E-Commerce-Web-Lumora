"use client";

import type { Editorial } from "@lumora/types";
import { Container } from "@lumora/ui";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useCallback, useRef } from "react";
import { Reveal } from "@/components/common/reveal";
import { useScrollProgress } from "@/hooks/use-scroll-progress";
import { Link } from "@/i18n/navigation";

/** Two staggered columns that drift at different speeds. */
export function Lookbook({ stories }: { stories: Editorial[] }) {
  const t = useTranslations("home");
  const ref = useRef<HTMLDivElement>(null);
  const drift = useCallback((progress: number) => ref.current?.style.setProperty("--drift", progress.toFixed(4)), []);
  useScrollProgress(ref, "enter", drift);

  return (
    <Container className="py-16 md:py-28">
      <h2 className="font-serif text-6xl !font-extralight uppercase leading-none md:text-[11rem]">{t("lookbook")}</h2>
      <p className="mt-4 max-w-sm text-sm text-muted">{t("lookbookText")}</p>
      <div ref={ref} className="mt-10 grid grid-cols-2 gap-3 pb-24 md:gap-x-24">
        {stories.map((story, index) => (
          <div key={story.id} className={index % 2 ? "translate-y-[calc(96px-var(--drift,0.5)*48px)]" : "translate-y-[calc(var(--drift,0.5)*-24px)]"}>
            <Reveal>
              <Link href={`/campaign/${story.slug}`} className="group block">
                <span className="relative block aspect-[929/1300] overflow-hidden rounded-2xl bg-sand">
                  <Image src={story.image} alt={story.title} fill sizes="(min-width: 768px) 40vw, 50vw" className="object-cover transition-transform duration-1000 group-hover:scale-105" />
                </span>
                <span className="mt-3 block text-sm">{String(index + 1).padStart(2, "0")} — {story.title}</span>
              </Link>
            </Reveal>
          </div>
        ))}
      </div>
    </Container>
  );
}
