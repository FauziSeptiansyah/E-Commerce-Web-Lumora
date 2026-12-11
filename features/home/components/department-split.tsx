import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import type { ImageAsset } from "@/types";
import { Link } from "@/i18n/navigation";

const panes = [
  { key: "menswear", href: "/product?category=men", position: "object-[38%_30%]" },
  { key: "womenswear", href: "/product?category=women", position: "object-[52%_40%]" },
] as const;

/** The pane under the cursor widens. */
export function DepartmentSplit({ images }: { images: { menswear?: ImageAsset; womenswear?: ImageAsset } }) {
  const t = useTranslations("home");
  return (
    <section className="flex flex-col gap-3 p-3 md:h-[min(86svh,52rem)] md:flex-row">
      {panes.filter((pane) => images[pane.key]).map((pane) => (
        <Link key={pane.key} href={pane.href} className="group relative h-[62svh] overflow-hidden rounded-3xl text-surface transition-[flex-grow] duration-1000 md:h-auto md:flex-1 md:hover:grow-[1.8]">
          <Image src={images[pane.key]!} alt="" fill sizes="(min-width: 768px) 65vw, 100vw" className={`scale-105 object-cover transition-transform duration-1000 group-hover:scale-100 ${pane.position}`} />
          <span className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent" />
          <span className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-3">
            <span className="font-serif text-4xl !font-extralight uppercase md:text-5xl">{t(pane.key)}</span>
            <span className="grid size-12 shrink-0 -rotate-45 place-items-center rounded-full bg-surface text-ink transition-transform duration-500 group-hover:rotate-0"><ArrowRight className="size-5" /></span>
          </span>
        </Link>
      ))}
    </section>
  );
}
