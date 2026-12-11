"use client";

import { Input, Select } from "@/components/ui";
import { useTranslations } from "next-intl";
import { ApiForm } from "@/components/forms/api-form";
import { createTicket } from "@/features/account/actions";

/** Tiket bantuan baru; `orders` dipakai untuk memilih pesanan terkait (opsional). */
export function TicketForm({ orders }: { orders: { id: string; number: string }[] }) {
  const t = useTranslations("support");
  return (
    <ApiForm action={createTicket} submitLabel={t("submit")}>
      <Input label={t("subject")} name="subject" required maxLength={150} />
      <Select label={t("order")} name="orderId" defaultValue="">
        <option value="">{t("noOrder")}</option>
        {orders.map((o) => <option key={o.id} value={o.id}>{o.number}</option>)}
      </Select>
      <label className="block space-y-1.5 text-xs font-semibold">
        {t("message")}
        <textarea name="message" required rows={4} maxLength={2000} className="w-full rounded-xl border border-line bg-transparent p-3 text-sm font-normal" />
      </label>
    </ApiForm>
  );
}
