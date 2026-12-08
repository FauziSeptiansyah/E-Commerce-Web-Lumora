"use client";

import type { Product } from "@lumora/types";
import { Button, cn } from "@lumora/ui";
import { X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import { Dialog } from "radix-ui";
import { useRef, useState } from "react";
import { AddToCart } from "@/features/cart/components/add-to-cart";
import { useQuickView } from "@/features/catalog/stores/quick-view-store";
import { WishlistButton } from "@/features/wishlist/components/wishlist-button";
import { Link } from "@/i18n/navigation";
import { Price } from "./price";

function Content({ product, close }: { product: Product; close: () => void }) {
  const t = useTranslations("product");
  const locale = useLocale() as "id" | "en";
  const [detail, setDetail] = useState(false);
  const photo = useRef<HTMLDivElement>(null);
  const image = detail ? product.images.hover : product.images.primary;

  return (
    <div className="grid gap-5 p-4 md:grid-cols-2 md:gap-10 md:p-8">
      <div ref={photo} className="relative aspect-square overflow-hidden rounded-2xl bg-sand md:aspect-[4/5]">
        <Image key={image.src} src={image} alt={product.name} fill sizes="(min-width: 768px) 440px, 100vw" className="animate-fade-in object-cover object-[50%_20%]" />
      </div>
      <div className="space-y-4 md:self-center">
        <p className="text-xs uppercase tracking-[0.14em] text-muted">{product.color}</p>
        <Dialog.Title className="font-serif text-4xl leading-none">{product.name}</Dialog.Title>
        <Price product={product} className="text-lg" />
        <Dialog.Description className="text-sm text-muted">{product.description[locale]}</Dialog.Description>
        <div className="inline-flex rounded-full bg-sand p-1">
          {[false, true].map((value) => (
            <button key={String(value)} type="button" aria-pressed={detail === value} onClick={() => setDetail(value)} className={cn("min-h-10 rounded-full px-4 text-xs uppercase tracking-wider", detail === value && "bg-surface shadow-sm")}>
              {value ? t("detail") : t("onModel")}
            </button>
          ))}
        </div>
        <AddToCart product={product} compact flySource={() => photo.current} onAdded={close} />
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Button asChild variant="link" size="inline"><Link href={`/product/${product.slug}`} onClick={close}>{t("fullDetail")}</Link></Button>
          <WishlistButton productId={product.id} name={product.name} withLabel />
        </div>
      </div>
    </div>
  );
}

export function QuickView({ products }: { products: Product[] }) {
  const t = useTranslations("catalog");
  const { productId, close } = useQuickView();
  const product = products.find((p) => p.id === productId);

  return (
    <Dialog.Root open={Boolean(product)} onOpenChange={(open) => !open && close()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 animate-fade-in bg-ink/40 backdrop-blur-sm" />
        <Dialog.Content className="fixed inset-x-0 bottom-0 z-50 max-h-[92svh] animate-in-bottom overflow-y-auto rounded-t-3xl bg-canvas md:inset-x-auto md:bottom-auto md:left-1/2 md:top-1/2 md:w-[min(56rem,94vw)] md:-translate-x-1/2 md:-translate-y-1/2 md:animate-fade-in md:rounded-3xl">
          <Dialog.Close className="absolute right-3 top-3 z-10 grid size-11 place-items-center rounded-full bg-surface/90" aria-label={t("close")}><X className="size-5" /></Dialog.Close>
          {product && <Content key={product.id} product={product} close={close} />}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
