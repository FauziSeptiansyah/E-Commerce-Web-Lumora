"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useEffect } from "react";

/** Inertial wheel scrolling. Touch devices keep their native scrolling. */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({
      autoRaf: true,
      allowNestedScroll: true,
      lerp: 0.09,
      // Leave the page alone while a dialog or drawer has locked scrolling.
      virtualScroll: () => !document.body.hasAttribute("data-scroll-locked"),
    });
    return () => lenis.destroy();
  }, []);
  return null;
}
