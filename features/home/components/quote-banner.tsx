import { Button } from "@/components/ui";
import { useTranslations } from "next-intl";
import Image from "next/image";
import type { ImageAsset } from "@/types";
import { Link } from "@/i18n/navigation";

export function QuoteBanner({ image }: { image?: ImageAsset }) {
  const t = useTranslations("home");
  return (
    <section className="relative flex h-[88svh] min-h-[34rem] items-end overflow-hidden px-5 pb-12 text-surface md:items-center md:justify-end md:px-[5vw] md:pb-0">
      {image && <Image src={image} alt="" fill sizes="100vw" className="object-cover object-[40%_50%]" />}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/5 md:bg-gradient-to-l" />
      <div className="relative max-w-xl">
        <p className="text-xs font-medium uppercase tracking-[0.14em]">{t("madeIn")}</p>
        <h2 className="mb-7 mt-4 font-serif text-5xl !font-extralight uppercase leading-none md:text-7xl">{t("quote")}</h2>
        <Button asChild variant="light"><Link href="/about">{t("journalCta")}</Link></Button>
      </div>
    </section>
  );
}
