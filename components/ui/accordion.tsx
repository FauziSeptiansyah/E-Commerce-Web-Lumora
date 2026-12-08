import { Plus } from "lucide-react";
import type { ReactNode } from "react";

export function AccordionItem({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details className="group border-b border-line">
      <summary className="flex min-h-12 list-none items-center justify-between py-3 text-sm font-semibold [&::-webkit-details-marker]:hidden">
        {title}
        <Plus aria-hidden className="size-4 transition-transform group-open:rotate-45" />
      </summary>
      <div className="pb-4 text-sm leading-relaxed text-muted">{children}</div>
    </details>
  );
}
