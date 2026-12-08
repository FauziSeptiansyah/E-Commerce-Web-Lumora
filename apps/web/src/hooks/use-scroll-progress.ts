import { useEffect, type RefObject } from "react";

/**
 * Calls `onProgress` with 0..1 as the element scrolls past.
 * "through": a tall section from its top reaching the viewport top until its end.
 * "enter": from entering at the bottom until it sits a third from the top.
 */
export function useScrollProgress(ref: RefObject<HTMLElement | null>, mode: "through" | "enter", onProgress: (value: number) => void) {
  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const { top, height } = element.getBoundingClientRect();
      const value = mode === "through"
        ? -top / Math.max(1, height - window.innerHeight)
        : (window.innerHeight - top) / (window.innerHeight * 0.67);
      onProgress(Math.min(1, Math.max(0, value)));
    };
    const schedule = () => { frame ||= requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [ref, mode, onProgress]);
}
