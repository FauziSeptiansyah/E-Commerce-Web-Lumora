import { Button, Container, SectionHeading } from "@lumora/ui";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import hero from "@/assets/images/MainBanner.jpg";
import banner from "@/assets/images/SeccondBanner.jpg";
import { listProducts } from "@/features/catalog/services/catalog-service";
import { ProductGrid } from "@/features/catalog/components/product-grid";
import { listCampaigns } from "@/features/content/services/content-service";
import { Link } from "@/i18n/navigation";
import { initPage, type LocaleParams } from "@/lib/page";

export default async function HomePage(props: LocaleParams) {
  await initPage(props);
  const t = await getTranslations("home");
  const [products, newest, campaigns] = await Promise.all([listProducts(), listProducts({ sort: "newest" }), listCampaigns()]);

  return (
    <div className="space-y-16 md:space-y-24">
      <section className="relative h-[72svh] min-h-96 md:h-[80svh]">
        <Image src={hero} alt="" fill priority placeholder="blur" sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent" />
        <Container className="absolute inset-x-0 bottom-0 pb-8 text-white md:pb-14">
          <h1 className="mb-5 max-w-xl font-serif text-4xl leading-tight md:text-6xl">{t("heroTitle")}</h1>
          <Button asChild variant="light" size="lg"><Link href="/product">{t("shopNow")}</Link></Button>
        </Container>
      </section>

      <Container>
        <SectionHeading title={t("bestSeller")} action={<Button asChild variant="link" size="inline"><Link href="/product">{t("viewAll")}</Link></Button>} />
        <ProductGrid products={products.slice(0, 4)} />
      </Container>

      <Container>
        <p className="mx-auto mb-8 max-w-3xl text-center font-serif text-2xl leading-snug md:text-3xl">{t("manifesto")}</p>
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:grid-rows-2">
          {campaigns.slice(0, 3).map((campaign, index) => (
            <li key={campaign.id} className={index === 0 ? "col-span-2 aspect-[4/3] md:row-span-2 md:aspect-auto" : "aspect-[3/4]"}>
              <Link href={`/campaign/${campaign.slug}`} className="relative block h-full overflow-hidden bg-sand">
                <Image src={campaign.image} alt={campaign.title} fill sizes={index === 0 ? "(min-width: 768px) 66vw, 100vw" : "(min-width: 768px) 33vw, 50vw"} className="object-cover" />
              </Link>
            </li>
          ))}
        </ul>
      </Container>

      <Container>
        <h2 className="mb-6 text-center font-serif text-2xl md:text-3xl">{t("worldwide")}</h2>
        <div className="relative md:min-h-[32rem]">
          <div className="relative aspect-[4/3] md:absolute md:inset-0 md:aspect-auto">
            <Image src={banner} alt="" fill sizes="(min-width: 1280px) 1216px, 100vw" className="object-cover" />
          </div>
          <div className="bg-sand p-6 text-center md:absolute md:inset-y-6 md:left-6 md:flex md:w-2/5 md:flex-col md:items-center md:justify-center md:bg-canvas/85 md:backdrop-blur-md">
            <p className="text-xs uppercase tracking-widest text-muted">{t("offer")}</p>
            <h3 className="my-3 font-serif text-3xl">{t("earlyAccess")}</h3>
            <p className="mb-5 max-w-sm text-sm text-muted">{t("offerText")}</p>
            <Button asChild><Link href="/sign-up">{t("join")}</Link></Button>
          </div>
        </div>
      </Container>

      <Container>
        <SectionHeading title={t("newArrivals")} />
        <ProductGrid products={newest.slice(0, 4)} />
      </Container>
    </div>
  );
}
