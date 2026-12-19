import { EmptyState } from "@/components/ui";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { formatDate } from "@/lib/format";
import { MarkRead } from "@/features/notifications/components/mark-read";
import { getNotifications, type AppNotification } from "@/features/notifications/service";
import { initPage, type LocaleParams } from "@/lib/page";

/** Halaman tujuan saat notifikasi ditekan: pesanan atau voucher. */
function target(n: AppNotification, invoices: Map<string, string>) {
  const { type, orderId, voucherId } = n.data;
  if (type === "order" && orderId && invoices.has(orderId)) return `/order-status/${invoices.get(orderId)}` as const;
  if (type === "promo" && voucherId) return "/gift-card-voucher" as const;
  return null;
}

export default async function NotificationsPage(props: LocaleParams) {
  const { locale } = await initPage(props);
  const t = await getTranslations("account");
  const { items, unread, invoices } = await getNotifications();
  return (
    <>
      <h1 className="mb-6 font-serif text-3xl !font-extralight uppercase md:mb-8 md:text-5xl">{t("notifications")}</h1>
      <MarkRead unread={unread} />
      {items.length === 0 ? (
        <EmptyState title={t("notificationsEmpty")} />
      ) : (
        <ul className="space-y-3">
          {items.map((n) => {
            const href = target(n, invoices);
            const isNew = n.readAt === null;
            const body = (
              <div className={`rounded-2xl border p-4 ${isNew ? "border-ink bg-surface" : "border-line"}`}>
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-semibold">{n.title}</p>
                  {isNew && <span className="size-2 shrink-0 rounded-full bg-danger" aria-label={t("unread")} />}
                </div>
                <p className="mt-1 text-sm text-muted">{n.body}</p>
                <p className="mt-1 text-xs text-muted">{formatDate(n.createdAt, locale)}</p>
              </div>
            );
            return <li key={n.id}>{href ? <Link href={href} className="block">{body}</Link> : body}</li>;
          })}
        </ul>
      )}
    </>
  );
}
