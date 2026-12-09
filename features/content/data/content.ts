import type { Editorial, Store } from "@/types";
import { contract, images, type ImagePath } from "@/data/contract";

const editorial = (type: "campaign" | "lookbook"): Editorial[] =>
  contract.editorials
    .filter((e) => e.type === type && e.isActive)
    .map((e) => ({ id: e.id, slug: e.slug, title: e.title, summary: e.summary, image: images[e.image as ImagePath], publishedAt: e.publishedAt }));

export const campaigns = editorial("campaign");
// Di web, "collections" adalah lookbook (cerita bergambar). Di kontrak itu editorial bertipe lookbook.
export const collections = editorial("lookbook");

export const stores: Store[] = contract.stores
  .filter((s) => s.isActive)
  .sort((a, b) => a.sortOrder - b.sortOrder)
  .map((s) => ({ id: s.id, name: s.name, venue: s.venue, address: s.address, phone: s.phone, hours: s.openingHours, image: images[s.image as ImagePath] }));
