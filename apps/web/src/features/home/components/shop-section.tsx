"use client";

import type { Category, Product } from "@lumora/types";
import { Button, Container, SectionHeading } from "@lumora/ui";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { ProductGrid } from "@/features/catalog/components/product-grid";
import { Link } from "@/i18n/navigation";

export function ShopSection({ products }: { products: Product[] }) {
  const t = useTranslations("home");
  const nav = useTranslations("nav");
  const [category, setCategory] = useState<Category | "all">("all");
  const shown = category === "all" ? products : products.filter((p) => p.category === category);

  return (
    <Container className="py-16 md:py-28">
      <SectionHeading title={t("shopTitle")} action={<Button asChild variant="link" size="inline"><Link href="/product">{t("viewAll")}</Link></Button>} />
      <div role="group" aria-label={t("filter")} className="mb-6 flex flex-wrap gap-2">
        {(["all", "men", "women"] as const).map((key) => (
          <Button key={key} variant={category === key ? "primary" : "subtle"} aria-pressed={category === key} onClick={() => setCategory(key)}>
            {key === "all" ? t("all") : nav(key)}
          </Button>
        ))}
      </div>
      <ProductGrid products={shown} />
      <p className="mt-6 text-xs text-muted">{t("sample")}</p>
    </Container>
  );
}
