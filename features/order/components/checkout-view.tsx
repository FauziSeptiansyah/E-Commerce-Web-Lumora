"use client";

import type { Product } from "@/types";
import { AccordionItem, Button, Card, EmptyState, Input } from "@/components/ui";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useState, type FormEvent } from "react";
import { AddressFields } from "@/features/account/components/address-fields";
import { useCartItems } from "@/features/cart/hooks/use-cart-items";
import { Link } from "@/i18n/navigation";
import { formatRupiah } from "@/lib/format";
import { VoucherForm } from "./voucher-form";

export function CheckoutView({ products }: { products: Product[] }) {
  const t = useTranslations("checkout");
  const { hydrated, items, subtotal } = useCartItems(products);
  const [submitted, setSubmitted] = useState(false);

  if (!hydrated) return <div className="min-h-64" />;
  if (items.length === 0) {
    return <EmptyState title={t("empty")} action={<Button asChild><Link href="/product">{t("browse")}</Link></Button>} />;
  }

  const placeOrder = (event: FormEvent) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_24rem] lg:items-start">
      <form id="checkout-form" onSubmit={placeOrder} className="space-y-8">
        <section className="space-y-4">
          <h2 className="font-serif text-xl">{t("contact")}</h2>
          <Input label={t("email")} type="email" name="email" autoComplete="email" required />
        </section>
        <section className="space-y-4">
          <h2 className="font-serif text-xl">{t("delivery")}</h2>
          <AddressFields />
          <Input label={t("note")} name="note" placeholder={t("notePlaceholder")} />
        </section>
      </form>

      <div className="space-y-4 lg:sticky lg:top-6">
        <Card className="space-y-4">
          <h2 className="font-serif text-xl">{t("summary")}</h2>
          <ul className="space-y-3">
            {items.map(({ product, size, quantity, total }) => (
              <li key={`${product.id}-${size}`} className="flex gap-3 text-sm">
                <Image src={product.images.primary} alt="" sizes="64px" className="h-20 w-16 rounded-xl object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold">{product.name}</p>
                  <p className="text-xs text-muted">{product.color} / {size} × {quantity}</p>
                  <p>{formatRupiah(total)}</p>
                </div>
              </li>
            ))}
          </ul>
          <VoucherForm />
          <dl className="space-y-2 border-t border-line pt-4 text-sm">
            <div className="flex justify-between"><dt>{t("subtotal")}</dt><dd>{formatRupiah(subtotal)}</dd></div>
            <div className="flex justify-between"><dt>{t("shipping")}</dt><dd>{t("shippingPending")}</dd></div>
            <div className="flex justify-between text-lg font-semibold"><dt>{t("total")}</dt><dd>{formatRupiah(subtotal)}</dd></div>
          </dl>
          <Button type="submit" form="checkout-form" size="lg" block>{t("placeOrder")}</Button>
          <p role="status" className="text-sm text-accent">{submitted ? t("demo") : ""}</p>
        </Card>
        <div>
          <AccordionItem title={t("help.shippingTitle")}>{t("help.shipping")}</AccordionItem>
          <AccordionItem title={t("help.assistTitle")}>{t("help.assist")}</AccordionItem>
          <AccordionItem title={t("help.secureTitle")}>{t("help.secure")}</AccordionItem>
        </div>
      </div>
    </div>
  );
}
