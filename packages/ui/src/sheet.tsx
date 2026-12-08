"use client";

import { X } from "lucide-react";
import { Dialog } from "radix-ui";
import type { ReactNode } from "react";
import { cn } from "./cn";

type SheetProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Omit when the sheet is opened from state elsewhere. */
  trigger?: ReactNode;
  title: string;
  closeLabel: string;
  side?: "left" | "right" | "bottom";
  children: ReactNode;
};

const sides = {
  left: "inset-y-0 left-0 w-[85%] max-w-sm data-[state=closed]:animate-out-left data-[state=open]:animate-in-left",
  right: "inset-y-0 right-0 w-[85%] max-w-sm data-[state=closed]:animate-out-right data-[state=open]:animate-in-right",
  bottom: "inset-x-0 bottom-0 max-h-[85dvh] data-[state=closed]:animate-out-bottom data-[state=open]:animate-in-bottom",
};

/** Slide-over panel with focus trap, used for the mobile menu and filters. */
export function Sheet({ open, onOpenChange, trigger, title, closeLabel, side = "left", children }: SheetProps) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      {trigger && <Dialog.Trigger asChild>{trigger}</Dialog.Trigger>}
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/40 data-[state=closed]:animate-fade-out data-[state=open]:animate-fade-in" />
        <Dialog.Content aria-describedby={undefined} className={cn("fixed z-50 flex flex-col overflow-y-auto bg-canvas p-5 shadow-xl", sides[side])}>
          <div className="mb-4 flex items-center justify-between">
            <Dialog.Title className="text-xs font-semibold uppercase tracking-[0.14em]">{title}</Dialog.Title>
            <Dialog.Close className="-mr-2 grid size-11 place-items-center" aria-label={closeLabel}>
              <X className="size-5" />
            </Dialog.Close>
          </div>
          {children}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
