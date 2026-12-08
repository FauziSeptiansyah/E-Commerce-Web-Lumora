"use client";

import type { Product } from "@lumora/types";
import { Button, cn } from "@lumora/ui";
import { ArrowRight, ArrowUpRight, Search, X } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { Dialog } from "radix-ui";
import { useRef, useState, type FormEvent } from "react";
import { Price } from "@/features/catalog/components/price";
import { matchesQuery } from "@/features/catalog/utils/search";
import { Link, useRouter } from "@/i18n/navigation";

const MAX_SUGGESTIONS = 4;

/** Words that match the catalogue; picking one fills the field. */
const popular = ["Hoodie", "Polo", "Jacket", "Tee", "Set"];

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

  const heading = "mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted";

  return (
    <Dialog.Root open={open} onOpenChange={change}>
      <Dialog.Trigger data-search-trigger className="grid size-11 place-items-center" aria-label={t("open")}>
        <Search className="size-5" />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 animate-fade-in bg-ink/30 backdrop-blur-md" />
        {/* Full screen on phones, a floating panel from md up. */}
        <Dialog.Content aria-describedby={undefined} className="fixed inset-0 z-50 animate-rise overflow-y-auto bg-canvas md:inset-x-4 md:bottom-auto md:top-3 md:mx-auto md:max-h-[calc(100dvh-1.5rem)] md:max-w-5xl md:rounded-[2rem] md:shadow-2xl">
          <Dialog.Title className="sr-only">{t("open")}</Dialog.Title>
          <div className="sticky top-0 z-10 flex items-center gap-2 bg-canvas p-3 md:gap-3 md:p-5">
            <form role="search" onSubmit={submit} className="flex h-14 min-w-0 flex-1 items-center gap-3 rounded-full border border-transparent bg-surface pl-5 pr-1.5 shadow-sm transition focus-within:border-ink md:h-16">
              <Search aria-hidden className="size-5 shrink-0 text-muted" />
              {/* The pill's border is the focus indicator, so the default outline is removed. */}
              <input ref={input} type="search" enterKeyHint="search" autoFocus value={query} onChange={(e) => setQuery(e.target.value)} aria-label={t("open")} placeholder={t("placeholder")}
                className="h-full min-w-0 flex-1 bg-transparent font-serif text-lg outline-none placeholder:text-muted/70 focus-visible:outline-none md:text-2xl [&::-webkit-search-cancel-button]:hidden" />
              {query && (
                <button type="button" className="grid size-11 shrink-0 place-items-center rounded-full text-muted hover:bg-sand hover:text-ink" aria-label={t("clear")} onClick={() => { setQuery(""); input.current?.focus(); }}>
                  <X className="size-4" />
                </button>
              )}
              <button type="submit" className={cn("hidden size-12 shrink-0 place-items-center rounded-full bg-ink text-canvas transition md:grid", !term && "opacity-30")} aria-label={t("open")}>
                <ArrowRight className="size-5" />
              </button>
            </form>
            <Dialog.Close className="min-h-11 shrink-0 px-2 text-xs font-medium uppercase tracking-[0.1em] text-muted hover:text-ink">{t("close")}</Dialog.Close>
          </div>

          <p role="status" className="sr-only">{term && (results.length ? t("found", { count: results.length }) : t("none", { query: term }))}</p>

          <div className="grid gap-7 px-4 pb-8 pt-2 md:grid-cols-[12rem_1fr] md:gap-10 md:px-7">
            <aside className="space-y-6">
              <div>
                <h2 className={heading}>{t("popular")}</h2>
                <ul className="flex flex-wrap gap-2">
                  {popular.map((word) => (
                    <li key={word}>
                      <button type="button" aria-pressed={term === word} onClick={() => setQuery(word)} className={cn("h-10 rounded-full border px-4 text-sm transition", term === word ? "border-ink bg-ink text-canvas" : "border-line hover:border-ink")}>
                        {word}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="hidden md:block">
                <h2 className={heading}>{t("quick")}</h2>
                <ul>
                  {quickLinks.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href} onClick={() => change(false)} className="group flex items-center justify-between border-b border-line py-3 font-serif text-xl">
                        {nav(link.label)}
                        <ArrowUpRight aria-hidden className="size-4 text-muted transition group-hover:translate-x-0.5 group-hover:text-ink" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>

            <section aria-label={term ? t("results", { count: results.length }) : t("suggested")}>
              <h2 className={heading}>{term ? t("results", { count: results.length }) : t("suggested")}</h2>
              {term && results.length === 0 ? (
                <p className="py-12 text-center font-serif text-2xl text-muted">{t("none", { query: term })}</p>
              ) : (
                <ul className="grid grid-cols-2 gap-x-3 gap-y-5 md:grid-cols-4">
                  {shown.map((product, index) => (
                    <li key={product.id} className="animate-rise" style={{ animationDelay: `${index * 60}ms` }}>
                      <Link href={`/product/${product.slug}`} onClick={() => change(false)} className="group block">
                        <span className="relative block aspect-[4/5] overflow-hidden rounded-2xl bg-sand">
                          <Image src={product.images.primary} alt="" fill sizes="(min-width: 768px) 190px, 50vw" className="object-cover object-[50%_20%] transition-transform duration-700 group-hover:scale-105" />
                        </span>
                        <span className="mt-2 block truncate text-sm">{product.name}</span>
                        <Price product={product} />
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
              {results.length > 0 && (
                <Button size="lg" block className="mt-6" onClick={search}>{t("viewAll")} <ArrowRight aria-hidden className="size-4" /></Button>
              )}
            </section>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
