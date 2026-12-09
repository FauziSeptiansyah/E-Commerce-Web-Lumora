import { contract, images, type ImagePath } from "@/data/contract";

// Slide hero dari kontrak (khusus channel web atau semua), urut sortOrder.
export const heroSlides = contract.heroSlides
  .filter((s) => s.isActive && s.channel !== "app")
  .sort((a, b) => a.sortOrder - b.sortOrder)
  .map((s) => ({ productId: s.productId, model: images[s.modelImage as ImagePath], tint: s.tint }));
