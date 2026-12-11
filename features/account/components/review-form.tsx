"use client";

import { Select } from "@/components/ui";
import { useTranslations } from "next-intl";
import { ApiForm } from "@/components/forms/api-form";
import { submitReview } from "@/features/account/actions";

/** Ulasan satu barang (rating 1–5 dan komentar). */
export function ReviewForm({ orderItemId }: { orderItemId: string }) {
  const t = useTranslations("review");
  return (
    <ApiForm action={submitReview} submitLabel={t("submit")}>
      <input type="hidden" name="orderItemId" value={orderItemId} />
      <Select label={t("rating")} name="rating" defaultValue="5">
        {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{"★".repeat(n)} ({n})</option>)}
      </Select>
      <label className="block space-y-1.5 text-xs font-semibold">
        {t("comment")}
        <textarea name="comment" required rows={3} maxLength={1000} className="w-full rounded-xl border border-line bg-transparent p-3 text-sm font-normal" />
      </label>
    </ApiForm>
  );
}
