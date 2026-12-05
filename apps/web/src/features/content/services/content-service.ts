import type { Locale } from "@lumora/types";
import { campaigns, collections, stores } from "@/features/content/data/content";
import * as en from "@/features/content/data/legal.en";
import * as id from "@/features/content/data/legal.id";

export const listCampaigns = async () => campaigns;
export const getCampaign = async (slug: string) => campaigns.find((c) => c.slug === slug);
export const listCollections = async () => collections;
export const listStores = async () => stores;
export const getLegal = async (locale: Locale, key: "privacyPolicy" | "termsOfService") =>
  ({ id, en })[locale][key];
