"use client";

import { useTranslations } from "next-intl";
import { useActionState } from "react";
import { resendResetCode } from "@/features/auth/actions";

/** Tautan kecil untuk meminta kode baru; tidak bersaing dengan tombol utama formulir. */
export function ResendCode({ email }: { email: string }) {
  const t = useTranslations("auth");
  const [state, submit, pending] = useActionState(resendResetCode, { error: "" });
  return (
    <form action={submit} className="mt-3 space-y-1">
      <input type="hidden" name="email" value={email} />
      <button type="submit" disabled={pending} className="min-h-11 text-sm underline underline-offset-4 hover:text-accent disabled:opacity-40">{t("resend")}</button>
      <p role="status" className={state.error ? "text-sm text-danger" : "text-sm text-accent"}>{state.error || state.message}</p>
    </form>
  );
}
