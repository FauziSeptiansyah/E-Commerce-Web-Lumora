"use client";

import { Button, Input } from "@/components/ui";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { subscribe } from "@/features/content/actions";

export function NewsletterForm() {
  const t = useTranslations("footer");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  return (
    <form onSubmit={async (e) => {
      e.preventDefault();
      const form = e.currentTarget;
      setBusy(true);
      const error = await subscribe(String(new FormData(form).get("email") ?? ""));
      setBusy(false);
      setMessage(error || t("subscribed"));
      if (!error) form.reset();
    }}>
      <div className="flex gap-2">
        <div className="min-w-0 flex-1"><Input label={t("email")} hideLabel type="email" name="email" required placeholder={t("email")} /></div>
        <Button type="submit" variant="light" className="h-12" disabled={busy}>{t("subscribe")}</Button>
      </div>
      <p role="status" className="mt-2 min-h-4 text-xs text-canvas/60">{message}</p>
    </form>
  );
}
