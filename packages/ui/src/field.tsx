import { ChevronDown } from "lucide-react";
import { useId, type ComponentProps } from "react";
import { cn } from "./cn";

// text-base on mobile stops iOS from zooming into focused fields.
const control =
  "h-12 w-full rounded-none border border-line bg-surface px-4 text-base text-ink placeholder:text-muted focus:border-ink md:text-sm";

type FieldProps = { label: string; hint?: string; hideLabel?: boolean };

export function Input({ label, hint, hideLabel, className, id, ...props }: FieldProps & ComponentProps<"input">) {
  const generated = useId();
  const fieldId = id ?? generated;
  return (
    <div className="space-y-1.5">
      <label htmlFor={fieldId} className={cn("block text-xs font-semibold", hideLabel && "sr-only")}>
        {label}
      </label>
      <input id={fieldId} className={cn(control, className)} aria-describedby={hint ? `${fieldId}-hint` : undefined} {...props} />
      {hint && <p id={`${fieldId}-hint`} className="text-xs text-muted">{hint}</p>}
    </div>
  );
}

export function Select({ label, hideLabel, className, id, children, ...props }: FieldProps & ComponentProps<"select">) {
  const generated = useId();
  const fieldId = id ?? generated;
  return (
    <div className="space-y-1.5">
      <label htmlFor={fieldId} className={cn("block text-xs font-semibold", hideLabel && "sr-only")}>
        {label}
      </label>
      <div className="relative">
        <select id={fieldId} className={cn(control, "appearance-none pr-10", className)} {...props}>
          {children}
        </select>
        <ChevronDown aria-hidden className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
      </div>
    </div>
  );
}
