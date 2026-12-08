"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";

const LETTERS = [..."LUMORA"];

/** Survives remounts (e.g. switching language), so the intro never replays in a session. */
let dismissed = false;

/**
 * Brand intro shown once per browser session. The animation is pure CSS and ends hidden,
 * so the site is never stuck behind it, even if JavaScript fails.
 */
export function SplashScreen() {
  const t = useTranslations("about");
  const [visible, setVisible] = useState(() => !dismissed);
  if (!visible) return null;

  const dismiss = () => {
    dismissed = true;
    setVisible(false);
  };

  return (
    <div
      aria-hidden
      className="splash fixed inset-0 z-[100] flex animate-curtain flex-col items-center justify-center bg-canvas"
      onClick={dismiss}
      onAnimationEnd={(e) => e.target === e.currentTarget && dismiss()}
    >
      <p className="flex pl-[0.4em] font-serif text-5xl tracking-[0.4em] md:text-7xl">
        {LETTERS.map((letter, index) => (
          <span key={index} className="inline-block animate-letter" style={{ animationDelay: `${index * 80}ms` }}>
            {letter}
          </span>
        ))}
      </p>
      <span className="mt-5 h-px w-40 animate-line bg-accent md:w-56" />
      <p className="mt-4 animate-tagline text-[10px] uppercase tracking-[0.35em] text-muted md:text-xs">{t("tagline")}</p>
    </div>
  );
}
