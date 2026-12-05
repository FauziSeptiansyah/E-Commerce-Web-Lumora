import type { ImageAsset } from "@lumora/types";

export type MenuKey = "men" | "women" | "newIn" | "collection" | "campaign";

export type MenuEntry = {
  key: MenuKey;
  href: string;
  /** Text links in the panel; labels are keys of the "nav" messages. */
  links?: { label: "viewAll" | "latest" | "lowestPrice" | "available"; href: string }[];
  features?: { title: string; href: string; image: ImageAsset }[];
};
