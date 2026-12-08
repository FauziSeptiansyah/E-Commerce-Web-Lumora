export const LOCALES = ["id", "en"] as const;

export type Locale = (typeof LOCALES)[number];

export type LocalizedText = Record<Locale, string>;

export interface ImageAsset {
  src: string;
  width: number;
  height: number;
  blurDataURL?: string;
}
