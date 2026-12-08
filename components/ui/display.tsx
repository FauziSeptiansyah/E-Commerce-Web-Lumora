import type { ComponentProps, ReactNode } from "react";
import { cn } from "./cn";

export function Container({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("mx-auto w-full max-w-[120rem] px-4 sm:px-6 md:px-[5vw]", className)} {...props} />;
}

export function Badge({ className, ...props }: ComponentProps<"span">) {
  return <span className={cn("inline-block rounded-full bg-surface px-2 py-1 text-[11px] font-semibold tracking-wide text-danger", className)} {...props} />;
}

export function Card({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("rounded-2xl border border-line bg-surface p-4 sm:p-5", className)} {...props} />;
}

export function SectionHeading({ title, action }: { title: string; action?: ReactNode }) {
  return (
    <div className="mb-5 flex items-end justify-between gap-4 md:mb-8">
      <h2 className="font-serif text-4xl md:text-5xl">{title}</h2>
      {action}
    </div>
  );
}

export function EmptyState({ title, action }: { title: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-5 rounded-2xl border border-dashed border-line px-6 py-16 text-center">
      <p className="text-muted">{title}</p>
      {action}
    </div>
  );
}
