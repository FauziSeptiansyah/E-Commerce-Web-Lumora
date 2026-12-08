"use client";

import { cn } from "@/components/ui";
import { useSyncExternalStore, type ReactNode } from "react";

const subscribe = (onChange: () => void) => {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
};

/** Transparent over the top of the page; frosted once scrolled, hovered or a menu is open. */
export function HeaderShell({ children }: { children: ReactNode }) {
  const scrolled = useSyncExternalStore(subscribe, () => window.scrollY > 24, () => false);
  return (
    <header
      className={cn(
        "sticky top-0 z-40 h-16 transition-[background-color,box-shadow] duration-500",
        "hover:bg-canvas/85 hover:backdrop-blur-xl has-[[data-state=open]]:bg-canvas",
        scrolled && "bg-canvas/80 shadow-[0_1px_0_var(--color-line)] backdrop-blur-xl",
      )}
    >
      {children}
    </header>
  );
}
