import { Button } from "@/components/ui";
import { useTranslations } from "next-intl";
import Image from "next/image";
import type { ImageAsset } from "@/types";
import { Link } from "@/i18n/navigation";

export function JoinBanner({ image }: { image?: ImageAsset }) {
  const t = useTranslations("home");
  return (
    <section className="relative flex min-h-[80svh] items-end justify-end overflow-hidden p-4 md:items-center md:p-[5vw]">
      {image && <Image src={image} alt="" fill sizes="100vw" className="object-cover object-[40%_50%]" />}
      <div className="relative w-full max-w-md rounded-3xl bg-canvas/85 p-7 backdrop-blur-xl md:p-10">
        <p className="text-xs font-medium uppercase tracking-[0.14em]">{t("offer")}</p>
        <h2 className="my-3 font-serif text-4xl leading-none md:text-5xl">{t("earlyAccess")}</h2>
        <p className="mb-6 text-sm text-muted">{t("offerText")}</p>
        <Button asChild><Link href="/sign-up">{t("join")}</Link></Button>
      </div>
    </section>
  );
}
