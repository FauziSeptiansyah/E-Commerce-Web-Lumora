"use client";

import { Button } from "@/components/ui";
import type { ReactNode } from "react";
import { useQuickView } from "@/features/catalog/stores/quick-view-store";

export function QuickViewButton({ productId, className, children }: { productId: string; className?: string; children: ReactNode }) {
  const open = useQuickView((s) => s.open);
  return <Button variant="light" className={className} onClick={() => open(productId)}>{children}</Button>;
}
