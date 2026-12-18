"use client";

import { Button, Input } from "@/components/ui";
import { useTranslations } from "next-intl";
import { startTransition, useActionState } from "react";
import { resetPassword } from "@/features/auth/actions";
import { PasswordFields } from "./password-fields";

/**
 * Formulir kata sandi baru. Dikirim lewat onSubmit, bukan atribut action, supaya React tidak
 * mengosongkan kolom (email dan kode) ketika server menolak kodenya.
 */
export function ResetPasswordForm({ email }: { email: string }) {
  const t = useTranslations("auth");
  const form = useTranslations("form");
  const [state, submit, pending] = useActionState(resetPassword, { error: "" });
  return (
    <form
      className="space-y-4"
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        startTransition(() => submit(data));
      }}
    >
      <Input label={form("email")} name="email" type="email" autoComplete="email" defaultValue={email} required />
      <Input label={t("code")} hint={t("codeHint")} name="code" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" maxLength={6} required />
      <PasswordFields />
      <Button type="submit" size="lg" block disabled={pending}>{t("continue")}</Button>
      <p role="status" className="text-sm text-danger">{state.error}</p>
    </form>
  );
}
