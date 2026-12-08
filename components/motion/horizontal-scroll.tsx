"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { useMediaQuery } from "@/hooks/use-media-query";
import { useScrollProgress } from "@/hooks/use-scroll-progress";

/**
 * On desktop, scrolling down slides the track sideways while the section stays pinned.
 * On phones (and with reduced motion) it is an ordinary swipeable row.
 */
export function HorizontalScroll({ heading, children, className }: { heading: ReactNode; children: ReactNode; className?: string }) {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const pinned = useMediaQuery("(min-width: 768px) and (prefers-reduced-motion: no-preference)");
  const [distance, setDistance] = useState(0);

  useEffect(() => {
    const element = track.current;
    if (!element || !pinned) return;
    const measure = () => setDistance(Math.max(0, element.scrollWidth - element.clientWidth));
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, [pinned]);

  const move = useCallback(
    (progress: number) => {
      if (track.current) track.current.style.transform = pinned ? `translateX(${-progress * distance}px)` : "";
      section.current?.style.setProperty("--progress", progress.toFixed(4));
    },
    [pinned, distance],
  );
  useScrollProgress(section, "through", move);

  return (
    <section ref={section} className={className} style={pinned ? { height: `calc(100vh + ${distance}px)` } : undefined}>
      <div className={pinned ? "sticky top-16 flex h-[calc(100vh-4rem)] flex-col justify-center overflow-hidden" : undefined}>
        {heading}
        <div ref={track} className={pinned ? "flex gap-6 px-8 will-change-transform" : "flex snap-x gap-3 overflow-x-auto px-4 pb-2"}>
          {children}
        </div>
        {pinned && <div aria-hidden className="mx-8 mt-10 h-px bg-current/20"><div className="h-full origin-left scale-x-[var(--progress,0)] bg-current" /></div>}
      </div>
    </section>
  );
}
