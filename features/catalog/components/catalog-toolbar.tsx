"use client";

import type { Category } from "@/types";
import { Select } from "@/components/ui";
import { Check } from "lucide-react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { SORT_KEYS } from "@/features/catalog/constants/sort";
import type { CatalogFilters, SortKey } from "@/features/catalog/types/catalog";

const TABS = ["", "men", "women"] as const;

/** Filter state lives in the URL so results can be shared and survive reloads. */
export function CatalogToolbar({ category, inStock, sort, q, count }: CatalogFilters & { count: number }) {
  const t = useTranslations("catalog");
  const router = useRouter();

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
    <div className="mb-6 space-y-3">
      {/* Kategori: kontrol segmen selebar layar, satu ketukan. */}
      <div role="tablist" aria-label={t("category")} className="grid grid-cols-3 gap-1 rounded-full border border-line bg-surface p-1">
        {TABS.map((key) => {
          const active = (category ?? "") === key;
          return (
            <button
              key={key || "all"}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => apply({ category: (key || undefined) as Category | undefined })}
              className={`h-10 rounded-full text-xs font-semibold uppercase tracking-widest transition-colors ${active ? "bg-ink text-canvas" : "text-muted hover:text-ink"}`}
            >
              {key ? t(key) : t("all")}
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          aria-pressed={inStock}
          onClick={() => apply({ inStock: !inStock })}
          className={`inline-flex h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-sm transition-colors ${inStock ? "border-ink bg-ink text-canvas" : "border-line bg-surface text-ink"}`}
        >
          {inStock && <Check className="size-4" aria-hidden />}
          {t("inStockOnly")}
        </button>
        <div className="min-w-0 flex-1 sm:max-w-56 sm:ml-auto">
          <Select label={t("sortBy")} hideLabel className="h-11 rounded-full" value={sort} onChange={(e) => apply({ sort: e.target.value as SortKey })}>
            {SORT_KEYS.map((key) => (
              <option key={key} value={key}>{t(`sort.${key}`)}</option>
            ))}
          </Select>
        </div>
      </div>

      <p className="text-xs text-muted" role="status">{t("results", { count })}</p>
    </div>
  );
}
