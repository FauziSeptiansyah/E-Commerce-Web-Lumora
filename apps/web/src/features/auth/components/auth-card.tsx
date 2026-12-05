import type { ReactNode } from "react";

export function AuthCard({ title, description, children }: { title: string; description?: string; children: ReactNode }) {
  return (
    <section className="mx-auto w-full max-w-md">
      <h1 className="mb-2 text-center font-serif text-3xl">{title}</h1>
      {description && <p className="text-center text-sm text-muted">{description}</p>}
      <div className="mt-6">{children}</div>
    </section>
  );
}
