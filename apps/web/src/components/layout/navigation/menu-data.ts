import type { MenuEntry } from "@/components/layout/types/menu";
import { listProducts } from "@/features/catalog/services/catalog-service";
import { listCampaigns, listCollections } from "@/features/content/services/content-service";

const categoryLinks = (category: "men" | "women"): MenuEntry["links"] => [
  { label: "viewAll", href: `/product?category=${category}` },
  { label: "latest", href: `/product?category=${category}&sort=newest` },
  { label: "lowestPrice", href: `/product?category=${category}&sort=priceAsc` },
  { label: "available", href: `/product?category=${category}&inStock=1` },
];

/** Built on the server so the menu follows catalogue and content data. */
export async function getMenu(): Promise<MenuEntry[]> {
  const [men, women, collections, campaigns] = await Promise.all([
    listProducts({ category: "men" }),
    listProducts({ category: "women" }),
    listCollections(),
    listCampaigns(),
  ]);
  const products = (items: typeof men) =>
    items.slice(0, 3).map((p) => ({ title: p.name, href: `/product/${p.slug}`, image: p.images.primary }));

  return [
    { key: "men", href: "/product?category=men", links: categoryLinks("men"), features: products(men) },
    { key: "women", href: "/product?category=women", links: categoryLinks("women"), features: products(women) },
    { key: "newIn", href: "/product?sort=newest" },
    {
      key: "collection",
      href: "/collection",
      links: [{ label: "viewAll", href: "/collection" }],
      features: collections.slice(0, 3).map((c) => ({ title: c.title, href: "/collection", image: c.image })),
    },
    {
      key: "campaign",
      href: "/campaign",
      links: [{ label: "viewAll", href: "/campaign" }],
      features: campaigns.slice(0, 3).map((c) => ({ title: c.title, href: `/campaign/${c.slug}`, image: c.image })),
    },
  ];
}
