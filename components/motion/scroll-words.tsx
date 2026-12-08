"use client";

import { useCallback, useRef } from "react";
import { useScrollProgress } from "@/hooks/use-scroll-progress";

/** Words darken one after another as the paragraph is scrolled into view. */
export function ScrollWords({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const paint = useCallback((progress: number) => {
    const words = ref.current?.children;
    if (!words) return;
    for (let i = 0; i < words.length; i++) {
      (words[i] as HTMLElement).style.opacity = String(Math.min(1, Math.max(0.14, progress * words.length - i)));
    }
  }, []);
  useScrollProgress(ref, "enter", paint);

  return (
    <p ref={ref} className={className}>
      {text.split(" ").map((word, index) => <span key={index}>{word} </span>)}
    </p>
  );
}
