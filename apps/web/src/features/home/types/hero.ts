import type { ImageAsset, Product } from "@lumora/types";

export type HeroSlide = {
  product: Product;
  /** Cut-out model photo with a transparent background. */
  model: ImageAsset;
  /** Stage background while this slide is active. */
  tint: string;
};
