import type { Editorial, Locale, Store } from "@/types";
import type * as C from "@/data/contract/types";
import { apiGet, mediaIndex, toImage } from "@/lib/api";
import * as en from "@/features/content/data/legal.en";
import * as id from "@/features/content/data/legal.id";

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

// Teks hukum masih dari berkas lokal; isi di backend baru placeholder.
export const getLegal = async (locale: Locale, key: "privacyPolicy" | "termsOfService") =>
  ({ id, en })[locale][key];

export type HeroSlide = { productId: string; model: ReturnType<typeof toImage>; tint: string };

/** Slide hero untuk web (channel web atau semua). */
export async function listHeroSlides(): Promise<HeroSlide[]> {
  const [rows, media] = await Promise.all([apiGet<C.HeroSlide[]>("hero-slides?channel=web"), mediaIndex()]);
  return rows.map((s) => ({ productId: s.productId, model: toImage(media, s.modelImage), tint: s.tint }));
}
