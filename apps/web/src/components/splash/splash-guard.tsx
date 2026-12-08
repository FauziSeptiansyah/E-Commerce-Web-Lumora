"use client";

import { useServerInsertedHTML } from "next/navigation";
import { useRef } from "react";

// Runs before first paint: on later page loads in the same session, CSS hides the splash.
const script = `try{if(sessionStorage.getItem("lumora-intro"))document.documentElement.dataset.intro="seen";else sessionStorage.setItem("lumora-intro","1")}catch(e){}`;

/** Adds the script to the server HTML only, so React never renders a script tag in the browser. */
export function SplashGuard() {
  const inserted = useRef(false);
  useServerInsertedHTML(() => {
    if (inserted.current) return null;
    inserted.current = true;
    return <script dangerouslySetInnerHTML={{ __html: script }} />;
  });
  return null;
}
