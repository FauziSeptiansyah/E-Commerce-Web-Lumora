import { Button, Container, SectionHeading } from "@/components/ui";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import { HorizontalScroll } from "@/components/motion/horizontal-scroll";
import { ScrollWords } from "@/components/motion/scroll-words";
import { listProducts } from "@/features/catalog/services/catalog-service";
import { getBanners, listCampaigns, listCollections, listHeroSlides, listStores, listTicker } from "@/features/content/services/content-service";
import { DepartmentSplit } from "@/features/home/components/department-split";
import { HeroCarousel } from "@/features/home/components/hero-carousel";
import { JoinBanner } from "@/features/home/components/join-banner";
import { Lookbook } from "@/features/home/components/lookbook";
import { QuoteBanner } from "@/features/home/components/quote-banner";
import { ShopSection } from "@/features/home/components/shop-section";
import { StoreList } from "@/features/home/components/store-list";
import { Ticker } from "@/features/home/components/ticker";
import { ZoomEditorial } from "@/features/home/components/zoom-editorial";
import { Link } from "@/i18n/navigation";
import { initPage, type LocaleParams } from "@/lib/page";

export default async function HomePage(props: LocaleParams) {
  const { locale } = await initPage(props);
  const t = await getTranslations("home");
  const [products, campaigns, collections, stores, heroSlides, banners, ticker] = await Promise.all([listProducts(), listCampaigns(), listCollections(), listStores(), listHeroSlides(), getBanners(), listTicker(locale)]);

  const slides = heroSlides.flatMap(({ productId, ...slide }) => {
    const product = products.find((p) => p.id === productId);
    return product ? [{ ...slide, product }] : [];
  });

  return (
    <>
      {slides.length > 0 && <HeroCarousel slides={slides} />}
      <Ticker items={ticker} />
      <ShopSection products={products} />
      <Container className="pb-16 md:pb-28">
        <ScrollWords text={t("manifesto")} className="mx-auto max-w-4xl text-center font-serif text-3xl leading-snug md:text-5xl" />
      </Container>
      <ZoomEditorial image={banners.home_journal?.image} />
      <DepartmentSplit images={{ menswear: banners.home_menswear?.image, womenswear: banners.home_womenswear?.image }} />
      <HorizontalScroll
        className="bg-ink py-16 text-canvas md:py-0"
        heading={<Container><SectionHeading title={t("collections")} action={<Button asChild variant="link" size="inline" className="text-canvas"><Link href="/collection">{t("viewAll")}</Link></Button>} /></Container>}
      >
        {collections.map((item) => (
          <Link key={item.id} href="/collection" className="group w-[72vw] shrink-0 snap-center md:w-[min(28vw,24rem,46vh)]">
            <span className="relative block aspect-[4/5] overflow-hidden rounded-2xl bg-sand">
              <Image src={item.image} alt={item.title} fill sizes="(min-width: 768px) 28vw, 72vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
            </span>
            <span className="mt-3 block text-sm">{item.title}</span>
          </Link>
        ))}
      </HorizontalScroll>
      <Lookbook stories={campaigns} />
      <QuoteBanner image={banners.home_quote?.image} />
      <StoreList stores={stores} />
      <JoinBanner image={banners.home_join?.image} />
    </>
  );
}
