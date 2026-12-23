"use client";

import type { Product } from "@/types";
import type * as C from "@/types/contract";
import { AccordionItem, Button, Card, EmptyState, Input, Select } from "@/components/ui";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useCart } from "@/features/cart/stores/cart-store";
import { useCartItems } from "@/features/cart/hooks/use-cart-items";
import { placeOrder, quoteOrder, quoteShipping, type Quote, type ShippingAvailability } from "@/features/order/actions";
import { Link, useRouter } from "@/i18n/navigation";
import { formatRupiah } from "@/lib/format";
import { VoucherForm } from "./voucher-form";

type Props = {
  products: Product[];
  signedIn: boolean;
  expired?: boolean;
  addresses: C.CustomerAddress[];
  shippingMethods: C.ShippingMethod[];
  paymentMethods: C.PaymentMethod[];
};

export function CheckoutView({ products, signedIn, expired, addresses, shippingMethods, paymentMethods }: Props) {
  const t = useTranslations("checkout");
  const ta = useTranslations("auth");
  const router = useRouter();
  const { hydrated, items, subtotal } = useCartItems(products);
  const [addressId, setAddressId] = useState(addresses.find((a) => a.isDefault)?.id ?? addresses[0]?.id ?? "");
  const [shippingMethodId, setShippingMethodId] = useState(shippingMethods[0]?.id ?? "");
  const [paymentMethod, setPaymentMethod] = useState<string>(paymentMethods[0]?.code ?? "");
  const [voucherCode, setVoucherCode] = useState("");
  const [note, setNote] = useState("");
  const [quote, setQuote] = useState<Quote | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [availability, setAvailability] = useState<ShippingAvailability>({});

  const lines = items.map((i) => ({ productId: i.product.id, size: i.size, quantity: i.quantity }));
  const key = JSON.stringify([lines, addressId, shippingMethodId, voucherCode]);

  const address = addresses.find((a) => a.id === addressId);
  const shipKey = JSON.stringify([lines, addressId, voucherCode]);

  // Cek layanan kurir mana yang melayani alamat ini.
  useEffect(() => {
    if (!signedIn || !addressId || lines.length === 0 || shippingMethods.length === 0) return;
    let current = true;
    void quoteShipping({ lines, addressId, voucherCode, paymentMethod, note }, shippingMethods.map((m) => m.id)).then((result) => {
      if (!current) return;
      setAvailability(result);
      // Pindah otomatis bila layanan terpilih tidak melayani alamat ini.
      setShippingMethodId((now) => result[now] !== "unavailable" ? now : shippingMethods.find((m) => result[m.id] !== "unavailable")?.id ?? now);
    });
    return () => { current = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shipKey, signedIn]);

  // Hitung ulang di server setiap pilihan berubah.
  useEffect(() => {
    if (!signedIn || !addressId || !shippingMethodId || lines.length === 0) return;
    let current = true;
    void quoteOrder({ lines, addressId, shippingMethodId, voucherCode, paymentMethod, note }).then((result) => {
      if (!current) return;
      if (result.ok) { setQuote(result.quote ?? null); setError(""); } else { setQuote(null); setError(result.error); }
    });
    return () => { current = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, signedIn]);

  if (!hydrated) return <div className="min-h-64" />;
  if (items.length === 0) {
    return <EmptyState title={t("empty")} action={<Button asChild><Link href="/product">{t("browse")}</Link></Button>} />;
  }
  if (!signedIn) {
    return <EmptyState title={expired ? ta("expired") : t("signInFirst")} action={<Button asChild><Link href={{ pathname: "/sign-in", query: expired ? { next: "/checkout", expired: "1" } : { next: "/checkout" } }}>{t("signIn")}</Link></Button>} />;
  }

  const submit = async () => {
    setBusy(true);
    const result = await placeOrder({ lines, addressId, shippingMethodId, voucherCode, paymentMethod, note });
    if (!result.ok) { setError(result.error); setBusy(false); return; }
    useCart.getState().clear();
    if (result.paymentUrl) window.location.assign(result.paymentUrl);
    else router.push(`/order-status/${result.invoice}`);
  };

  const row = (label: string, value: number, negative = false) =>
    value > 0 && <div className="flex justify-between"><dt>{label}</dt><dd>{negative ? "−" : ""}{formatRupiah(value)}</dd></div>;

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_24rem] lg:items-start">
      <div className="space-y-8">
        <section className="space-y-4">
          <h2 className="font-serif text-xl">{t("address")}</h2>
          {addresses.length === 0 ? (
            <p className="text-sm text-muted">{t("noAddress")} <Link href="/address-book" className="underline">{t("addAddress")}</Link></p>
          ) : (
            <Select label={t("address")} hideLabel value={addressId} onChange={(e) => setAddressId(e.target.value)}>
              {addresses.map((a) => <option key={a.id} value={a.id}>{a.label} — {a.recipientName}, {a.street}, {a.city}</option>)}
            </Select>
          )}
          <Input label={t("note")} name="note" placeholder={t("notePlaceholder")} value={note} onChange={(e) => setNote(e.target.value)} />
        </section>
        <section className="space-y-4">
          <h2 className="font-serif text-xl">{t("shippingMethod")}</h2>
          <Select label={t("shippingMethod")} hideLabel value={shippingMethodId} onChange={(e) => setShippingMethodId(e.target.value)}>
            {shippingMethods.map((m) => {
              const state = availability[m.id];
              const label = typeof state === "object" ? ` — ${formatRupiah(state.fee)}${state.etdDays ? ` · ${t("shipEta", { days: state.etdDays })}` : ""}` : state === "unavailable" ? ` — ${t("shipUnavailable", { province: address?.province ?? "" })}` : "";
              return <option key={m.id} value={m.id} disabled={state === "unavailable"}>{m.courierName} {m.serviceName}{label}</option>;
            })}
          </Select>
        </section>
        <section className="space-y-4">
          <h2 className="font-serif text-xl">{t("paymentMethod")}</h2>
          <Select label={t("paymentMethod")} hideLabel value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
            {paymentMethods.map((m) => <option key={m.id} value={m.code}>{m.name}</option>)}
          </Select>
        </section>
      </div>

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
          <VoucherForm onApply={setVoucherCode} message={error && voucherCode ? error : undefined} />
          <dl className="space-y-2 border-t border-line pt-4 text-sm">
            <div className="flex justify-between"><dt>{t("subtotal")}</dt><dd>{formatRupiah(quote?.itemsSubtotal ?? subtotal)}</dd></div>
            {quote && row(t("voucherDiscount"), quote.voucherDiscount, true)}
            {quote && row(t("memberDiscount"), quote.memberDiscount, true)}
            <div className="flex justify-between"><dt>{t("shipping")}</dt><dd>{quote ? formatRupiah(quote.shippingFee) : t("shippingPending")}</dd></div>
            {quote && row(t("shippingDiscount"), quote.shippingDiscount, true)}
            <div className="flex justify-between text-lg font-semibold"><dt>{t("total")}</dt><dd>{quote ? formatRupiah(quote.grandTotal) : t("calculating")}</dd></div>
          </dl>
          {quote?.shippingSource === "store" && <p className="text-xs text-muted">{t("shipStore")}</p>}
          <Button type="button" size="lg" block disabled={busy || !quote} onClick={submit}>{busy ? t("placing") : t("placeOrder")}</Button>
          <p role="status" className="text-sm text-danger">{error}</p>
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
