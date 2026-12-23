import { getLocale, getTranslations } from "next-intl/server";
import { Card } from "@/components/ui";
import type { Order } from "@/types";
import { formatDateTime } from "@/lib/format";
import { meRequest } from "@/lib/session";
import { trackingMapHtml, type MapPoint } from "../tracking-map-html";

/** Jawaban GET /v1/me/orders/{id}/tracking. */
type City = { name: string; lat: number; lng: number };
type Tracking = {
  status: string;
  link?: string;
  origin: City | null;
  destination: City | null;
  history: { description: string; status?: string; date: string; time: string; city: string; lat?: number; lng?: number }[];
};

const STEPS = ["packed", "pickup", "transit", "delivering", "delivered"] as const;
const PROBLEMS = ["cancelled", "rejected", "couriernotfound", "disposed", "returned", "returnintransit", "onhold"];
const EVENTS = ["confirmed", "scheduled", "allocated", "pickingup", "picked", "intransit", "droppingoff", "delivered", "onhold", "rejected", "couriernotfound", "cancelled", "returnintransit", "returned", "disposed"] as const;
/** Status kurir ditulis "dropping_off" atau "droppingOff", jadi disamakan dulu. */
/** Tanggal dan jam kurir (WIB) menjadi "22 Desember 2026 pukul 22.12 WIB"; bila bentuknya tidak dikenal, ditampilkan apa adanya. */
function eventTime(date: string, time: string, locale: "id" | "en") {
  const at = new Date(`${date}T${time.slice(0, 8)}+07:00`);
  return Number.isNaN(at.getTime()) ? [date, time.slice(0, 5)].filter(Boolean).join(" ") : formatDateTime(at.toISOString(), locale);
}
const plain = (status = "") => status.toLowerCase().replace(/[^a-z]/g, "");

function stepOf(orderStatus: Order["status"], courierStatus: string) {
  if (orderStatus === "packed") return 0;
  if (orderStatus !== "shipping") return 4;
  if (courierStatus === "delivered") return 4;
  if (courierStatus === "droppingoff") return 3;
  if (courierStatus === "picked" || courierStatus === "intransit") return 2;
  return 1;
}

/** Tahapan dan riwayat perjalanan paket; hanya untuk pesanan yang sudah dikemas atau dikirim. */
export async function TrackingSection({ order }: { order: Order }) {
  if (order.status === "awaitingPayment" || order.status === "cancelled") return null;
  const t = await getTranslations("tracking");
  const locale = (await getLocale()) as "id" | "en";
  let tracking: Tracking | null = null;
  let error = "";
  if (order.trackingNumber) {
    try {
      tracking = await meRequest<Tracking>(`/orders/${order.id}/tracking`);
    } catch {
      // 422 (kurir tidak bisa dilacak) dan 503 (kunci Biteship belum diisi) sama-sama bukan salah pelanggan.
      error = t("error");
    }
  }
  const courierStatus = plain(tracking?.status);
  const step = stepOf(order.status, courierStatus);
  // Jalur di peta: toko, lalu kota yang disebut kurir (dari yang terlama). Titik terakhir = perkiraan posisi paket.
  const path: MapPoint[] = [];
  const visit = (lat: number, lng: number, title: string) => {
    const last = path[path.length - 1];
    if (last?.lat !== lat || last.lng !== lng) path.push({ lat, lng, title });
  };
  if (tracking?.origin) visit(tracking.origin.lat, tracking.origin.lng, `${t("origin")}: ${tracking.origin.name}`);
  for (const event of [...(tracking?.history ?? [])].reverse()) {
    if (event.lat !== undefined && event.lng !== undefined) visit(event.lat, event.lng, event.city || event.description);
  }
  const target = tracking?.destination;
  const destination = target ? { lat: target.lat, lng: target.lng, title: `${t("destination")}: ${target.name}` } : null;
  if (step === 4 && destination) visit(destination.lat, destination.lng, destination.title);
  const records = [
    ...(tracking?.history ?? []).map((e) => {
      const event = EVENTS.find((name) => name === plain(e.status));
      return { title: event ? t(`events.${event}`) : e.description, note: event ? e.description : "", detail: [eventTime(e.date, e.time, locale), e.city].filter(Boolean).join(" · ") };
    }),
  ];

  return (
    <Card className="space-y-4">
      <h2 className="font-serif text-xl">{t("title")}</h2>
      {(path.length > 0 || destination) && (
        <>
          <iframe title={t("map")} srcDoc={trackingMapHtml(path, destination)} sandbox="allow-scripts" loading="lazy" className="h-72 w-full rounded-2xl border border-line" />
          <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
            {([["bg-ink", "legendLast"], ["bg-[#8a8680]", "legendPassed"], ["bg-[#2f7d4f]", "legendDestination"]] as const).map(([color, key]) => (
              <li key={key} className="flex items-center gap-1.5"><span className={`h-2.5 w-2.5 rounded-full ${color}`} />{t(key)}</li>
            ))}
          </ul>
          <p className="text-xs text-muted">{t("approx")}</p>
        </>
      )}
      <ol className="flex" aria-label={t("status")}>
        {STEPS.map((name, index) => (
          <li key={name} className="flex flex-1 flex-col items-center gap-1" aria-current={index === step ? "step" : undefined}>
            <div className="flex w-full items-center">
              <span className={`h-0.5 flex-1 ${index === 0 ? "" : index <= step ? "bg-ink" : "bg-line"}`} />
              <span className={`h-3 w-3 rounded-full ${index <= step ? "bg-ink" : "bg-line"}`} />
              <span className={`h-0.5 flex-1 ${index === STEPS.length - 1 ? "" : index < step ? "bg-ink" : "bg-line"}`} />
            </div>
            <span className={`text-center text-[10px] ${index === step ? "font-semibold" : "text-muted"}`}>{t(`steps.${name}`)}</span>
          </li>
        ))}
      </ol>
      {PROBLEMS.includes(courierStatus) && <p className="text-sm text-danger" role="alert">{t("problem")}</p>}
      {!order.trackingNumber && <p className="text-sm text-muted">{t("waiting")}</p>}
      {error && <p className="text-sm text-muted">{error}</p>}
      {tracking && records.length === 0 && <p className="text-sm text-muted">{t("empty")}</p>}
      {records.length > 0 && (
        <ol className="space-y-3 text-sm" aria-label={t("history")}>
          {records.map((record, index) => (
            <li key={index} className="flex gap-3">
              <span className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${index === 0 ? "bg-ink" : "bg-line"}`} />
              <div>
                <p className={index === 0 ? "font-semibold" : "text-muted"}>{record.title}</p>
                {record.note && <p className="text-xs text-muted">{record.note}</p>}
                <p className="text-xs text-muted">{record.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      )}
      {tracking?.link?.startsWith("https://track.biteship.com/") && (
        <a className="inline-flex min-h-11 items-center rounded-full border border-ink px-6 text-xs font-semibold uppercase tracking-widest" href={tracking.link} target="_blank" rel="noreferrer">{t("openBiteship")}</a>
      )}
    </Card>
  );
}
