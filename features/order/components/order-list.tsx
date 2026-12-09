"use client";

import type { OrderStatus } from "@/types";
import { Button, Card, cn, EmptyState } from "@/components/ui";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { Link } from "@/i18n/navigation";
import { formatDate, formatRupiah } from "@/lib/format";
import type { OrderDetail } from "@/features/order/types/order";

type Tab = OrderStatus | "closed";
const statuses: Tab[] = ["awaitingPayment", "packed", "shipping", "completed", "closed"];
const CLOSED: OrderStatus[] = ["cancelled", "returnRequested", "refunded"];

export function OrderList({ orders }: { orders: OrderDetail[] }) {
  const t = useTranslations("order");
  const locale = useLocale();
  const [active, setActive] = useState<Tab>("awaitingPayment");
  const visible = orders.filter((o) => (active === "closed" ? CLOSED.includes(o.status) : o.status === active));

  return (
    <>
      <div className="-mx-4 mb-4 flex gap-5 overflow-x-auto border-b border-line px-4 sm:mx-0 sm:px-0">
        {statuses.map((status) => (
          <button key={status} type="button" aria-pressed={status === active} onClick={() => setActive(status)}
            className={cn("min-h-11 shrink-0 border-b-2 text-sm", status === active ? "border-ink font-semibold" : "border-transparent text-muted")}>
            {t(`status.${status}`)}
          </button>
        ))}
      </div>
      {visible.length === 0 ? (
        <EmptyState title={t("empty")} />
      ) : (
        <ul className="grid gap-4 lg:grid-cols-2">
          {visible.map((order) => (
            <li key={order.invoice}>
              <Card className="space-y-2">
                <p className="text-xs text-muted">{formatDate(order.createdAt, locale)} · {t(`status.${order.status}`)}</p>
                <h2 className="break-all text-sm font-semibold">{order.invoice}</h2>
                <p className="text-sm">{t("total")}: {formatRupiah(order.total)}</p>
                <Button asChild variant="outline"><Link href={`/order-status/${order.invoice}`}>{t("detail")}</Link></Button>
              </Card>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
