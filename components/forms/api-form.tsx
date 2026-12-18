"use client";

import { Button } from "@/components/ui";
import { useTranslations } from "next-intl";
import { useActionState, type ReactNode } from "react";
import type { FormState } from "@/features/auth/actions";

/** Formulir yang dikirim ke server action; pesan galat dan keberhasilan datang dari server. */
export function ApiForm({ action, children, submitLabel }: { action: (state: FormState, form: FormData) => Promise<FormState>; children: ReactNode; submitLabel: string }) {
  const t = useTranslations("form");
  const [state, submit, pending] = useActionState(action, { error: "" });
  return (
    <form action={submit} className="space-y-4">
      {children}
      <Button type="submit" size="lg" block disabled={pending}>{submitLabel}</Button>
      <p role="status" className={state.error ? "text-sm text-danger" : "text-sm text-accent"}>{state.error || state.message || (state.ok ? t("saved") : "")}</p>
    </form>
  );
}
