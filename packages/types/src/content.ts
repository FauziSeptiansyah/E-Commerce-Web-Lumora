import type { LocalizedText, ImageAsset } from "./common";

export interface Editorial {
  id: string;
  slug: string;
  title: string;
  summary: LocalizedText;
  image: ImageAsset;
  publishedAt: string;
}

export interface Store {
  id: string;
  name: string;
  venue: string;
  address: string;
  phone: string;
  hours: { days: "weekdays" | "sunday"; open: string; close: string }[];
  image: ImageAsset;
}

export interface LegalDocument {
  title: string;
  sections: { heading: string; content: string[] }[];
}
