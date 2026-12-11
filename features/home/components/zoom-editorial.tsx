"use client";

import { Button } from "@/components/ui";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useCallback, useRef } from "react";
import type { ImageAsset } from "@/types";
import { useScrollProgress } from "@/hooks/use-scroll-progress";
import { Link } from "@/i18n/navigation";

/**
 * A framed photo opens to full screen while scrolling. --p (0..1) drives the CSS;
 * it defaults to 1, so without JavaScript or motion the photo is simply full size.
 */
export function ZoomEditorial({ image }: { image?: ImageAsset }) {
  const t = useTranslations("home");
  const ref = useRef<HTMLElement>(null);
  const paint = useCallback((progress: number) => {
    const eased = 1 - (1 - Math.min(1, progress / 0.75)) ** 3;
    ref.current?.style.setProperty("--p", eased.toFixed(4));
  }, []);
  useScrollProgress(ref, "through", paint);

  return (
    <section ref={ref} className="h-[220vh] motion-reduce:h-auto">
      <div className="sticky top-16 h-[calc(100svh-4rem)] overflow-hidden motion-reduce:static">
        <div className="absolute inset-0 [clip-path:inset(calc((1-var(--p,1))*38%)_calc((1-var(--p,1))*var(--side))_calc((1-var(--p,1))*8%)_round_calc((1-var(--p,1))*24px))] [--side:6%] md:[--side:26%]">
          {image && <Image src={image} alt="" fill sizes="100vw" className="scale-[calc(1.25-var(--p,1)*0.25)] object-cover object-[58%_40%]" />}
          <div className="absolute inset-0 bg-gradient-to-tr from-black/60 via-transparent opacity-[var(--p,1)]" />
        </div>
        <h2 className="pointer-events-none absolute inset-x-5 top-8 max-w-[10em] font-serif text-5xl !font-extralight uppercase leading-[0.95] opacity-[calc(1-var(--p,1)*3)] md:inset-x-[5vw] md:text-8xl">{t("journalTitle")}</h2>
        <div className="absolute inset-x-5 bottom-8 max-w-sm text-surface opacity-[calc(var(--p,1)*5-4)] md:inset-x-[5vw]">
          <p className="text-xs font-medium uppercase tracking-[0.14em]">{t("journalLabel")}</p>
          <p className="mb-5 mt-3 text-sm">{t("journalText")}</p>
          <Button asChild variant="light"><Link href="/campaign">{t("journalCta")}</Link></Button>
        </div>
      </div>
    </section>
  );
}
