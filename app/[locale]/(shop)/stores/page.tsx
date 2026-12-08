import { Button, Container } from "@/components/ui";
import { MapPin } from "lucide-react";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import { Breadcrumb } from "@/components/common/breadcrumb";
import { PageTitle } from "@/components/common/page-title";
import { listStores } from "@/features/content/services/content-service";
import { initPage, type LocaleParams } from "@/lib/page";

export default async function StoresPage(props: LocaleParams) {
  await initPage(props);
  const t = await getTranslations("stores");
  return (
    <Container>
      <Breadcrumb items={[{ label: t("title") }]} />
      <PageTitle>{t("title")}</PageTitle>
      <ul className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {(await listStores()).map((store, index) => (
          <li key={store.id}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-sand">
              <Image src={store.image} alt={store.name} fill loading={index < 2 ? "eager" : "lazy"} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="mt-4 space-y-3 text-sm">
              <h2 className="font-serif text-2xl">{store.name}</h2>
              <address className="not-italic text-muted"><strong className="block text-ink">{store.venue}</strong>{store.address}<br />{store.phone}</address>
              <div>
                <h3 className="font-semibold">{t("hours")}</h3>
                {store.hours.map((h) => <p key={h.days} className="text-muted">{t(h.days)} · {h.open}–{h.close}</p>)}
              </div>
              <Button asChild variant="outline">
                <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${store.venue}, ${store.address}`)}`} target="_blank" rel="noreferrer">
                  <MapPin className="size-4" />{t("directions")}
                </a>
              </Button>
            </div>
          </li>
        ))}
      </ul>
    </Container>
  );
}
