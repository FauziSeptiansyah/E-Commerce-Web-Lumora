"use client";

import type { Product } from "@lumora/types";
import { Button } from "@lumora/ui";
import { Search, X } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { Dialog } from "radix-ui";
import { useRef, useState, type FormEvent } from "react";
import { Price } from "@/features/catalog/components/price";
import { matchesQuery } from "@/features/catalog/utils/search";
import { Link, useRouter } from "@/i18n/navigation";

const MAX_SUGGESTIONS = 4;

const quickLinks = [
  { label: "men", href: "/product?category=men" },
  { label: "women", href: "/product?category=women" },
  { label: "newIn", href: "/product?sort=newest" },
] as const;

// Suggestions filter the dummy catalogue in the browser; replace with a search API later.
export function SearchDialog({ products }: { products: Product[] }) {
  const t = useTranslations("search");
  const nav = useTranslations("nav");
  const router = useRouter();
  const input = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const term = query.trim();
  const results = term ? products.filter((p) => matchesQuery(p, term)) : [];

  const change = (next: boolean) => {
    setOpen(next);
    if (!next) setQuery("");
  };

  // Before typing, show a few products instead of an empty panel.
  const shown = (term ? results : products.filter((p) => p.stock > 0)).slice(0, MAX_SUGGESTIONS);

  const search = () => {
    if (!term) return;
    change(false);
    router.push({ pathname: "/product", query: { q: term } });
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    search();
  };

  return (
    <Dialog.Root open={open} onOpenChange={change}>
      <Dialog.Trigger data-search-trigger className="grid size-11 place-items-center" aria-label={t("open")}>
        <Search className="size-5" />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/40" />
        {/* Full screen on phones, a drop-down panel from md up. */}
        <Dialog.Content aria-describedby={undefined} className="fixed inset-0 z-50 overflow-y-auto bg-canvas md:bottom-auto md:max-h-[85dvh] md:shadow-xl">
          <div className="mx-auto max-w-3xl px-4 pb-8 md:px-6">
            <Dialog.Title className="sr-only">{t("open")}</Dialog.Title>
            <div className="sticky top-0 z-10 flex items-center gap-3 bg-canvas py-3 md:py-5">
              <form role="search" onSubmit={submit} className="flex h-12 min-w-0 flex-1 items-center gap-3 border-b border-line transition-colors focus-within:border-ink">
                <Search aria-hidden className="size-5 shrink-0 text-muted" />
                {/* The underline is the focus indicator, so the default outline is removed. */}
                <input ref={input} type="search" enterKeyHint="search" autoFocus value={query} onChange={(e) => setQuery(e.target.value)} aria-label={t("open")} placeholder={t("placeholder")}
                  className="h-full min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted focus-visible:outline-none md:text-lg [&::-webkit-search-cancel-button]:hidden" />
                {query && (
                  <button type="button" className="grid size-11 shrink-0 place-items-center text-muted hover:text-ink" aria-label={t("clear")} onClick={() => { setQuery(""); input.current?.focus(); }}>
                    <X className="size-4" />
                  </button>
                )}
              </form>
              <Dialog.Close className="min-h-11 shrink-0 text-sm text-muted hover:text-ink">{t("close")}</Dialog.Close>
            </div>

            <p role="status" className="sr-only">{term && (results.length ? t("found", { count: results.length }) : t("none", { query: term }))}</p>

            {!term && (
              <div className="mt-3">
                <h2 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">{t("quick")}</h2>
                <ul className="flex flex-wrap gap-2">
                  {quickLinks.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href} onClick={() => change(false)} className="flex h-11 items-center rounded-full border border-line bg-surface px-5 text-sm hover:border-ink">
                        {nav(link.label)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {term && results.length === 0 && <p className="py-12 text-center text-sm text-muted">{t("none", { query: term })}</p>}

            {shown.length > 0 && (
              <section className="mt-6">
                <h2 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                  {term ? t("results", { count: results.length }) : t("suggested")}
                </h2>
                <ul className="grid grid-cols-2 gap-x-3 gap-y-5 md:grid-cols-4">
                  {shown.map((product) => (
                    <li key={product.id}>
                      <Link href={`/product/${product.slug}`} onClick={() => change(false)} className="group block">
                        <span className="relative block aspect-[3/4] overflow-hidden bg-sand">
                          <Image src={product.images.primary} alt="" fill sizes="(min-width: 768px) 180px, 50vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
                        </span>
                        <span className="mt-2 block truncate text-sm">{product.name}</span>
                        <Price product={product} />
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {results.length > 0 && (
              <Button variant="outline" size="lg" block className="mt-6" onClick={search}>{t("viewAll")}</Button>
            )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
