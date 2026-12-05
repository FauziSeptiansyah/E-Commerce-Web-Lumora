"use client";

import type { Category } from "@lumora/types";
import { Button, Select, Sheet } from "@lumora/ui";
import { SlidersHorizontal } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { useRouter } from "@/i18n/navigation";
import { SORT_KEYS } from "@/features/catalog/constants/sort";
import type { CatalogFilters, SortKey } from "@/features/catalog/types/catalog";

/** Filter state lives in the URL so results can be shared and survive reloads. */
export function CatalogToolbar({ category, inStock, sort, q, count }: CatalogFilters & { count: number }) {
  const t = useTranslations("catalog");
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const apply = (change: Partial<CatalogFilters>) => {
    const next = { category, inStock, sort, q, ...change };
    const query: Record<string, string> = {};
    if (next.q) query.q = next.q;
    if (next.category) query.category = next.category;
    if (next.inStock) query.inStock = "1";
    if (next.sort !== "featured") query.sort = next.sort;
    router.replace({ pathname: "/product", query }, { scroll: false });
  };

  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-y border-line py-3">
      <Sheet
        open={open}
        onOpenChange={setOpen}
        side="bottom"
        title={t("filter")}
        closeLabel={t("close")}
        trigger={
          <Button variant="subtle">
            <SlidersHorizontal className="size-4" /> {t("filter")}
          </Button>
        }
      >
        <div className="space-y-5">
          <Select label={t("category")} value={category ?? ""} onChange={(e) => apply({ category: (e.target.value || undefined) as Category | undefined })}>
            <option value="">{t("all")}</option>
            <option value="men">{t("men")}</option>
            <option value="women">{t("women")}</option>
          </Select>
          <label className="flex min-h-11 items-center gap-3 text-sm">
            <input type="checkbox" className="size-5 accent-ink" checked={inStock} onChange={(e) => apply({ inStock: e.target.checked })} />
            {t("inStockOnly")}
          </label>
          <Button block onClick={() => setOpen(false)}>{t("showResults", { count })}</Button>
        </div>
      </Sheet>
      <p className="order-last w-full text-xs text-muted sm:order-none sm:w-auto sm:self-center">{t("results", { count })}</p>
      <div className="min-w-0 flex-1 sm:max-w-56">
        <Select label={t("sortBy")} hideLabel className="h-11" value={sort} onChange={(e) => apply({ sort: e.target.value as SortKey })}>
          {SORT_KEYS.map((key) => (
            <option key={key} value={key}>{t(`sort.${key}`)}</option>
          ))}
        </Select>
      </div>
    </div>
  );
}
