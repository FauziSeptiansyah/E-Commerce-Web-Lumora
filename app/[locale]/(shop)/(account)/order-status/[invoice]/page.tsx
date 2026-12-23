import { Button, Card } from "@/components/ui";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import type { ReactNode } from "react";
import { notFound, redirect } from "next/navigation";
import type * as C from "@/types/contract";
import { TrackingSection } from "@/features/order/components/tracking-section";
import { CopyText } from "@/features/order/components/copy-text";
import { ReviewForm } from "@/features/account/components/review-form";
import { getOrder } from "@/features/order/services/order-service";
import { formatDate, formatRupiah } from "@/lib/format";
import { initPage, type LocaleParams } from "@/lib/page";
import { meRequest } from "@/lib/session";

function Rows({ rows }: { rows: [string, ReactNode][] }) {
  return (
    <Card>
      <dl className="space-y-2 text-sm">
        {rows.map(([label, value]) => (
          <div key={label} className="grid gap-0.5 sm:grid-cols-[10rem_1fr]">
            <dt className="text-muted">{label}</dt><dd className="break-words">{value}</dd>
          </div>
        ))}
      </dl>
    </Card>
  );
}

export default async function OrderDetailPage(props: LocaleParams<{ invoice: string }>) {
  const { invoice, locale } = await initPage(props);
  const order = await getOrder(invoice);
  if (order?.status === "awaitingPayment") {
    // Webhook Midtrans bisa terlambat atau tidak sampai; tanyakan langsung agar pesanan yang sudah dibayar tidak tertahan.
    let synced: { status?: string } | null = null;
    try {
      synced = await meRequest<{ status?: string }>(`/orders/${order.id}/sync-payment`, { method: "POST" });
    } catch {
      /* dibatasi 10 kali per 5 menit; status lama tetap ditampilkan */
    }
    // Permintaan GET yang sama dalam satu render dipakai ulang oleh Next.js, jadi muat ulang halaman agar data baru terambil.
    if (synced?.status && synced.status !== "pending_payment") redirect(`/${locale}/order-status/${invoice}`);
  }
  if (!order) notFound();
  const t = await getTranslations("order");
  const tr = await getTranslations("review");
  const reviewed = new Set(order.status === "completed" ? ((await meRequest<C.Review[]>("/reviews?limit=200")) ?? []).map((r) => r.orderItemId) : []);

  return (
    <div className="space-y-4">
      <h1 className="font-serif text-2xl">{t(`status.${order.status}`)}</h1>
      <Rows rows={[[t("invoice"), order.invoice], [t("date"), formatDate(order.createdAt, locale)]]} />
      {order.items.map(({ product, size, quantity, total, itemId }) => (
        <Card key={`${product.id}-${size}`} className="space-y-4">
          <div className="flex gap-3">
            <Image src={product.images.primary} alt="" sizes="64px" className="h-20 w-16 object-cover" />
            <div className="text-sm">
              <h2 className="font-semibold">{product.name}</h2>
              <p className="text-xs text-muted">{product.color} / {size} × {quantity}</p>
              <p>{formatRupiah(total)}</p>
            </div>
          </div>
          {order.status === "completed" && itemId && (reviewed.has(itemId)
            ? <p className="text-xs text-accent">{tr("done")}</p>
            : <details><summary className="min-h-11 cursor-pointer text-sm underline">{tr("title")}</summary><div className="pt-4"><ReviewForm orderItemId={itemId} /></div></details>)}
        </Card>
      ))}
      <TrackingSection order={order} />
      <Rows rows={[[t("courier"), order.courier || "—"], [t("tracking"), order.trackingNumber ? <CopyText value={order.trackingNumber} /> : t(`trackingEmpty.${order.status}` as never)], [t("address"), order.recipient.address], [t("phone"), order.recipient.phone]]} />
      <Rows rows={[[t("items"), formatRupiah(order.subtotal)], [t("shipping"), formatRupiah(order.shippingCost)], [t("discount"), formatRupiah(order.discount)], [t("grand"), formatRupiah(order.total)]]} />
      {order.status === "awaitingPayment" && (
        <>
          {order.paymentUrl ? (
            <Button asChild size="lg" block><a href={order.paymentUrl}>{t("pay")}</a></Button>
          ) : (
            <>
              <Button size="lg" block disabled>{t("pay")}</Button>
              <p className="text-xs text-muted">{t("payDemo")}</p>
            </>
          )}
        </>
      )}
    </div>
  );
}
