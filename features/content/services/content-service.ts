import type { Editorial, Locale, Store } from "@/types";
import type * as C from "@/types/contract";
import { notFound } from "next/navigation";
import { ApiError, apiGet, mediaIndex, toImage } from "@/lib/api";
import type { LegalDocument } from "@/types";

async function editorials(type: C.EditorialType): Promise<Editorial[]> {
  const [rows, media] = await Promise.all([apiGet<C.Editorial[]>("editorials"), mediaIndex()]);
  return rows
    .filter((e) => e.type === type)
    .map((e) => ({ id: e.id, slug: e.slug, title: e.title, summary: e.summary, image: toImage(media, e.image), publishedAt: e.publishedAt }));
}

export const listCampaigns = () => editorials("campaign");
export const getCampaign = async (slug: string) => (await listCampaigns()).find((c) => c.slug === slug);
// Di web, "collections" adalah lookbook (editorial bertipe lookbook).
export const listCollections = () => editorials("lookbook");

export async function listStores(): Promise<Store[]> {
  const [rows, media] = await Promise.all([apiGet<C.Store[]>("stores"), mediaIndex()]);
  return rows.map((s) => ({ id: s.id, name: s.name, venue: s.venue, address: s.address, phone: s.phone, hours: s.openingHours, image: toImage(media, s.image) }));
}

/** Halaman statis dari backend (/v1/pages/{slug}): about, terms-of-service, privacy-policy. */
export async function getPage(locale: Locale, slug: "about" | "terms-of-service" | "privacy-policy"): Promise<LegalDocument> {
  const page = await apiGet<C.Page>(`pages/${slug}`).catch((e) => { if (e instanceof ApiError && e.status === 404) notFound(); throw e; });
  return { title: page.title[locale], sections: page.content[locale].map((s) => ({ heading: s.heading, content: s.paragraphs })) };
}

export type HeroSlide = { productId: string; model: ReturnType<typeof toImage>; tint: string };

/** Slide hero untuk web (channel web atau semua). */
export async function listHeroSlides(): Promise<HeroSlide[]> {
  const [rows, media] = await Promise.all([apiGet<C.HeroSlide[]>("hero-slides?channel=web"), mediaIndex()]);
  return rows.map((s) => ({ productId: s.productId, model: toImage(media, s.modelImage), tint: s.tint }));
}

export type HomeBanners = Partial<Record<C.BannerPlacement, { image: ReturnType<typeof toImage>; link: string }>>;

/** Banner beranda untuk web, per posisi (home_journal, home_menswear, ...). */
export async function getBanners(): Promise<HomeBanners> {
  const [rows, media] = await Promise.all([apiGet<C.Banner[]>("banners?channel=web"), mediaIndex()]);
  const banners: HomeBanners = {};
  for (const b of rows.sort((a, b) => a.sortOrder - b.sortOrder)) banners[b.placement] ??= { image: toImage(media, b.image), link: b.link };
  return banners;
}

/** Teks berjalan di beranda, dalam bahasa yang diminta. */
export async function listTicker(locale: Locale) {
  return (await apiGet<C.TickerMessage[]>("ticker-messages")).sort((a, b) => a.sortOrder - b.sortOrder).map((m) => m.text[locale]);
}

export async function listSizeGuide() {
  return (await apiGet<C.SizeGuide[]>("size-guides")).filter((g) => !g.categoryId);
}

export type PublicReview = { id: string; rating: number; comment: string | null; reply: string | null; createdAt: string; authorName: string };

export async function listReviews(slug: string) {
  return apiGet<PublicReview[]>(`products/${slug}/reviews?limit=20`);
}
