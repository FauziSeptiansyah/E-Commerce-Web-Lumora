const DURATION = 700;

/** Flies a copy of the product photo into whichever cart icon is currently visible. */
export function flyToCart(source: Element | null, imageSrc: string): Promise<void> {
  const target = [...document.querySelectorAll("[data-cart-target]")].find((el) => el.getClientRects().length > 0);
  if (!source || !target || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return Promise.resolve();

  const from = source.getBoundingClientRect();
  const to = target.getBoundingClientRect();
  const width = Math.min(from.width, 180);
  const height = width * 1.25;
  const startX = from.left + (from.width - width) / 2;
  const startY = Math.max(72, from.top + (from.height - height) / 2);

  const ghost = document.createElement("img");
  ghost.src = imageSrc;
  ghost.alt = "";
  ghost.setAttribute("aria-hidden", "true");
  Object.assign(ghost.style, {
    position: "fixed", left: `${startX}px`, top: `${startY}px`, width: `${width}px`, height: `${height}px`,
    objectFit: "cover", zIndex: "60", pointerEvents: "none", boxShadow: "0 12px 32px rgb(0 0 0 / 0.2)",
  });
  document.body.appendChild(ghost);

  const dx = to.left + to.width / 2 - (startX + width / 2);
  const dy = to.top + to.height / 2 - (startY + height / 2);
  const animation = ghost.animate(
    [
      { transform: "translate(0, 0) scale(1)", opacity: 1 },
      { transform: `translate(${dx * 0.5}px, ${dy * 0.5 - 60}px) scale(0.55)`, opacity: 0.95, offset: 0.55 },
      { transform: `translate(${dx}px, ${dy}px) scale(0.08)`, opacity: 0.3 },
    ],
    { duration: DURATION, easing: "cubic-bezier(0.4, 0, 0.2, 1)" },
  );
  return animation.finished.then(
    () => ghost.remove(),
    () => ghost.remove(),
  );
}
