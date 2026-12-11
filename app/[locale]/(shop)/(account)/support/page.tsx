import { Card } from "@/components/ui";
import { getTranslations } from "next-intl/server";
import type * as C from "@/types/contract";
import { TicketForm } from "@/features/account/components/ticket-form";
import { formatDate } from "@/lib/format";
import { initPage, type LocaleParams } from "@/lib/page";
import { meRequest } from "@/lib/session";

// Tiket bantuan pelanggan: daftar (/v1/me/tickets) dan formulir tiket baru.
export default async function SupportPage(props: LocaleParams) {
  const { locale } = await initPage(props);
  const t = await getTranslations("support");
  const [tickets, orders] = await Promise.all([meRequest<C.SupportTicket[]>("/tickets?limit=50"), meRequest<C.Order[]>("/orders?limit=100")]);
  return (
    <>
      <h1 className="mb-6 font-serif text-3xl !font-extralight uppercase md:mb-8 md:text-5xl">{t("title")}</h1>
      <ul className="mb-10 space-y-3">
        {(tickets ?? []).length === 0 && <li className="text-sm text-muted">{t("empty")}</li>}
        {(tickets ?? []).map((k) => (
          <li key={k.id}>
            <Card className="space-y-1 text-sm">
              <p className="flex justify-between gap-3"><span className="font-semibold">{k.ticketNumber} · {k.subject}</span><span className="text-xs text-muted">{t(`status.${k.status}`)}</span></p>
              <p className="text-muted">{k.message}</p>
              {k.reply && <p className="border-l-2 border-ink pl-3">{k.reply}</p>}
              <p className="text-xs text-muted">{formatDate(k.createdAt, locale)}</p>
            </Card>
          </li>
        ))}
      </ul>
      <h2 className="mb-4 font-serif text-xl">{t("new")}</h2>
      <TicketForm orders={(orders ?? []).map((o) => ({ id: o.id, number: o.orderNumber }))} />
    </>
  );
}
