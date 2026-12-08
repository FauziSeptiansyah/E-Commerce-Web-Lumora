"use client";

import { Button } from "@/components/ui";
import { useTranslations } from "next-intl";
import { useState, type FormEvent, type ReactNode } from "react";

/**
 * Placeholder submit handling until the auth/account services exist.
 * method="post" keeps passwords out of the URL if JavaScript has not loaded yet.
 */
export function DemoForm({ children, submitLabel, matchPasswords }: { children: ReactNode; submitLabel: string; matchPasswords?: boolean }) {
  const t = useTranslations("form");
  const [message, setMessage] = useState<"demo" | "mismatch" | null>(null);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setMessage(matchPasswords && data.get("password") !== data.get("confirmPassword") ? "mismatch" : "demo");
  };

  return (
    <form method="post" onSubmit={submit} onChange={() => setMessage(null)} className="space-y-4">
      {children}
      <Button type="submit" size="lg" block>{submitLabel}</Button>
      <p role="status" className={message === "mismatch" ? "text-sm text-danger" : "text-sm text-accent"}>
        {message && t(message)}
      </p>
    </form>
  );
}
