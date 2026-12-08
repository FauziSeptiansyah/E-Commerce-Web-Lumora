import type { Editorial, Locale } from "@/types";
import { useLocale } from "next-intl";
import Image from "next/image";
import { Link } from "@/i18n/navigation";

export function EditorialGrid({ items, hrefBase }: { items: Editorial[]; hrefBase?: string }) {
  const locale: Locale = useLocale();
  return (
    <ul className={`grid gap-x-5 gap-y-10 sm:grid-cols-2 ${items.length % 4 === 0 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
      {items.map((item, index) => {
        const card = (
          <>
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-sand">
              <Image src={item.image} alt={item.title} fill loading={index < 3 ? "eager" : "lazy"} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
            </div>
            <h2 className="mt-4 font-serif text-2xl">{item.title}</h2>
            <p className="text-sm text-muted">{item.summary[locale]}</p>
          </>
        );
        return <li key={item.id} className="group">{hrefBase ? <Link href={`${hrefBase}/${item.slug}`}>{card}</Link> : card}</li>;
      })}
    </ul>
  );
}
