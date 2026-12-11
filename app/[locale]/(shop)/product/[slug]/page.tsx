import { AccordionItem, Badge, Container, SectionHeading } from "@/components/ui";
import { Check, MessageCircle, Phone } from "lucide-react";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Fragment, ViewTransition } from "react";
import { Breadcrumb } from "@/components/common/breadcrumb";
import { AddToCart } from "@/features/cart/components/add-to-cart";
import { getProduct, listProducts } from "@/features/catalog/services/catalog-service";
import { Price } from "@/features/catalog/components/price";
import { ProductGrid } from "@/features/catalog/components/product-grid";
import { WishlistButton } from "@/features/wishlist/components/wishlist-button";
import { formatRupiah } from "@/lib/format";
import { initPage, type LocaleParams } from "@/lib/page";
import { listReviews, listSizeGuide } from "@/features/content/services/content-service";
import { getSite } from "@/lib/site";

type Props = LocaleParams<{ slug: string }>;

export async function generateStaticParams() {
  // Bila backend belum jalan saat build, halaman dibuat saat pertama kali dibuka.
  try {
    return (await listProducts()).map(({ slug }) => ({ slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return { title: (await getProduct(slug))?.name };
}

export default async function ProductPage(props: Props) {
  const { slug, locale } = await initPage(props);
  const product = await getProduct(slug);
  if (!product) notFound();

  const t = await getTranslations("product");
  const catalog = await getTranslations("catalog");
  const SITE = await getSite();
  const [reviews, sizeGuide] = await Promise.all([listReviews(slug), listSizeGuide()]);
  const related = (await listProducts({ category: product.category })).filter((p) => p.id !== product.id);

  return (
    <Container>
      <Breadcrumb items={[{ label: catalog(product.category), href: `/product?category=${product.category}` }, { label: product.name }]} />

      <div className="grid gap-6 md:grid-cols-[1.5fr_1fr] md:gap-14">
        {/* Swipeable gallery on phones, side by side on larger screens. */}
        <div className="-mx-4 flex snap-x snap-mandatory gap-2 overflow-x-auto sm:mx-0 md:grid md:grid-cols-2 md:self-start">
          {[product.images.primary, product.images.hover].map((image, index) => {
            const frame = (
              <div data-fly-source={index === 0 || undefined} className="relative aspect-[3/4] w-[88%] shrink-0 snap-center overflow-hidden rounded-2xl bg-sand md:w-auto">
                <Image src={image} alt={`${product.name} ${index + 1}`} fill priority={index === 0} loading="eager" sizes="(min-width: 768px) 30vw, 88vw" className="object-cover" />
              </div>
            );
            return index === 0
              ? <ViewTransition key={image.src} name={`product-${product.id}`} share="morph" default="none">{frame}</ViewTransition>
              : <Fragment key={image.src}>{frame}</Fragment>;
          })}
        </div>

        <div className="space-y-5 md:sticky md:top-24 md:self-start">
          <div className="space-y-2">
            {product.discountPercent > 0 && <Badge>-{product.discountPercent}%</Badge>}
            <h1 className="font-serif text-4xl leading-none md:text-6xl">{product.name}</h1>
            <Price product={product} className="text-lg" />
            <p className="text-xs text-muted">{t("color")}: {product.color} · #{product.sku}</p>
          </div>

          <AddToCart product={product} />
          <WishlistButton productId={product.id} name={product.name} withLabel className="justify-start" />

          <ul className="space-y-3 border-y border-line py-4 text-sm text-muted">
            <li className="flex gap-3"><Check className="size-4 shrink-0" />{t("freeShipping", { amount: formatRupiah(SITE.freeShippingFrom) })}</li>
            <li><a className="flex gap-3" href={`tel:${SITE.phone.replaceAll(" ", "")}`}><Phone className="size-4 shrink-0" />{t("call")}</a></li>
            <li><a className="flex gap-3" href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noreferrer"><MessageCircle className="size-4 shrink-0" />{t("whatsapp")}</a></li>
            <li className="text-xs">{t("alteration")}</li>
          </ul>

          <div>
            <AccordionItem title={t("detail")}>{product.description[locale]} ({product.weightGram} g)</AccordionItem>
            <AccordionItem title={t("sizeChart")}>
              <p>{t("sizeChartText")}</p>
              <table className="mt-3 w-full text-left text-xs">
                <thead><tr><th className="py-1">Size</th><th>{t("chest")} (cm)</th><th>{t("length")} (cm)</th></tr></thead>
                <tbody>{sizeGuide.map((g) => <tr key={g.id} className="border-t border-line"><td className="py-1">{g.size}</td><td>{g.chestCm}</td><td>{g.lengthCm}</td></tr>)}</tbody>
              </table>
            </AccordionItem>
            <AccordionItem title={t("delivery")}>{t("deliveryText")}</AccordionItem>
          </div>
        </div>
      </div>

      <section className="mt-16 max-w-3xl">
        <SectionHeading title={t("reviews")} />
        {reviews.length === 0 ? <p className="text-sm text-muted">{t("noReviews")}</p> : (
          <ul className="divide-y divide-line">
            {reviews.map((r) => (
              <li key={r.id} className="space-y-1 py-4 text-sm">
                <p className="font-semibold">{r.authorName} · {"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}</p>
                {r.comment && <p>{r.comment}</p>}
                {r.reply && <p className="text-muted">↳ {r.reply}</p>}
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="mt-16">
        <SectionHeading title={t("related")} />
        <ProductGrid products={related.slice(0, 4)} />
      </section>
      {/* Room for the sticky buy bar. */}
      <div className="h-20 md:hidden" />
    </Container>
  );
}
