"use client";

import { Button, cn } from "@/components/ui";
import { ChevronLeft, ChevronRight, MoveHorizontal } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { Price } from "@/features/catalog/components/price";
import { useQuickView } from "@/features/catalog/stores/quick-view-store";
import type { HeroSlide } from "@/features/home/types/hero";
import { Link } from "@/i18n/navigation";

const CLICK_TOLERANCE = 6;

/** Glass tiles at different depths; they follow the cursor. */
const tiles = [
  { depth: 36, position: "left-[31%] top-[8%] h-20 w-24" },
  { depth: -48, position: "right-[18%] top-[9%] h-28 w-36" },
  { depth: 60, position: "right-[4%] top-[44%] size-24" },
  { depth: -30, position: "left-[3%] top-[70%] hidden h-24 w-20 md:block" },
  { depth: 52, position: "left-[44%] top-[28%] size-16" },
];

const follow = (depth: number): CSSProperties => ({
  translate: `calc(var(--mx, 0) * ${depth}px) calc(var(--my, 0) * ${depth * 0.6}px)`,
});

/**
 * Models stand on a turntable that only moves when the visitor drags, flicks,
 * or uses the arrows. Positions are written straight to the DOM, so dragging
 * does not re-render React on every frame.
 */
export function HeroCarousel({ slides }: { slides: HeroSlide[] }) {
  const t = useTranslations("home");
  const openQuickView = useQuickView((s) => s.open);
  const total = slides.length;
  const section = useRef<HTMLElement>(null);
  const models = useRef<(HTMLDivElement | null)[]>([]);
  const cursor = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(0);
  const motion = useRef({ position: 0, target: 0, frame: 0, mx: 0, my: 0, tx: 0, ty: 0 });
  const drag = useRef<{ x: number; from: number; lastX: number; lastTime: number; speed: number; moved: boolean } | null>(null);

  const wrap = useCallback((value: number) => ((value % total) + total) % total, [total]);
  const radius = () => {
    const width = section.current?.clientWidth ?? 0;
    return width < 768 ? width * 0.42 : Math.min(width * 0.33, 560);
  };

  const render = useCallback(() => {
    const width = section.current?.clientWidth ?? 0;
    const phone = width < 768;
    const spread = radius();
    const { position, mx, my } = motion.current;
    models.current.forEach((element, index) => {
      if (!element) return;
      let offset = wrap(index - position);
      if (offset > total / 2) offset -= total;
      const angle = (offset * Math.PI * 2) / total;
      const depth = Math.cos(angle);
      const near = (depth + 1) / 2;
      const opacity = Math.min(1, Math.max(0, (depth + 0.75) / 0.6));
      const x = Math.sin(angle) * spread + mx * near * 18;
      element.style.transform = `translate3d(calc(-50% + ${x}px), ${-(1 - near) * (phone ? 24 : 64)}px, 0) scale(${0.4 + 0.6 * near ** 1.5})`;
      element.style.opacity = String(opacity);
      element.style.zIndex = String(Math.round(near * 100));
      element.style.visibility = opacity < 0.01 ? "hidden" : "visible";
      element.style.filter = phone || near > 0.97 ? "" : `blur(${(1 - near) * 2.4}px) saturate(${0.7 + 0.3 * near})`;
    });
    section.current?.style.setProperty("--mx", mx.toFixed(4));
    section.current?.style.setProperty("--my", my.toFixed(4));
  }, [total, wrap]);

  // Eases towards the targets, then goes idle.
  const kick = useCallback(() => {
    const state = motion.current;
    if (state.frame) return;
    const step = () => {
      const ease = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : 0.085;
      if (!drag.current) state.position += (state.target - state.position) * ease;
      if (Math.abs(state.target - state.position) < 0.001) state.position = state.target;
      state.mx += (state.tx - state.mx) * 0.08;
      state.my += (state.ty - state.my) * 0.08;
      render();
      setActive(wrap(Math.round(drag.current ? state.position : state.target)));
      const busy = state.position !== state.target || Math.abs(state.tx - state.mx) + Math.abs(state.ty - state.my) > 0.002;
      state.frame = busy ? requestAnimationFrame(step) : 0;
    };
    state.frame = requestAnimationFrame(step);
  }, [render, wrap]);

  useEffect(() => {
    const state = motion.current;
    render();
    window.addEventListener("resize", render);
    return () => {
      window.removeEventListener("resize", render);
      cancelAnimationFrame(state.frame);
      state.frame = 0;
    };
  }, [render]);

  const goTo = (position: number) => {
    motion.current.target = position;
    kick();
  };
  const step = (by: number) => goTo(Math.round(motion.current.target) + by);
  const show = (index: number) => {
    let by = wrap(index - Math.round(motion.current.target));
    if (by > total / 2) by -= total;
    step(by);
  };

  const parallax = (event: PointerEvent) => {
    if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - box.left;
    const y = event.clientY - box.top;
    motion.current.tx = (x / box.width) * 2 - 1;
    motion.current.ty = (y / box.height) * 2 - 1;
    if (cursor.current) cursor.current.style.transform = `translate(${x}px, ${y}px)`;
    kick();
  };

  const startDrag = (event: PointerEvent) => {
    if (event.button !== 0) return;
    drag.current = { x: event.clientX, from: motion.current.position, lastX: event.clientX, lastTime: event.timeStamp, speed: 0, moved: false };
  };
  const moveDrag = (event: PointerEvent) => {
    const state = drag.current;
    if (!state) return;
    const distance = event.clientX - state.x;
    if (!state.moved) {
      if (Math.abs(distance) < CLICK_TOLERANCE) return;
      state.moved = true;
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    const elapsed = event.timeStamp - state.lastTime;
    if (elapsed > 8) {
      state.speed = (event.clientX - state.lastX) / elapsed;
      state.lastX = event.clientX;
      state.lastTime = event.timeStamp;
    }
    motion.current.position = motion.current.target = state.from - distance / (radius() * 1.1);
    kick();
  };
  const endDrag = (event: PointerEvent) => {
    const state = drag.current;
    drag.current = null;
    if (!state) return;
    if (state.moved) {
      // Momentum: a quick flick carries on for up to three models.
      const idle = event.timeStamp - state.lastTime > 80;
      const fling = idle ? 0 : Math.max(-3, Math.min(3, (-state.speed * 240) / (radius() * 1.1)));
      return goTo(Math.round(motion.current.position + fling));
    }
    const element = (event.target as Element).closest<HTMLElement>("[data-slide]");
    if (!element || event.type !== "pointerup") return goTo(Math.round(motion.current.target));
    const index = Number(element.dataset.slide);
    if (index === active) openQuickView(slides[index].product.id);
    else show(index);
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    step(event.key === "ArrowLeft" ? -1 : 1);
  };

  const current = slides[active];
  const arrow = "grid size-11 shrink-0 place-items-center rounded-full bg-surface/70 backdrop-blur transition hover:scale-105 hover:bg-surface";

  return (
    <section
      ref={section}
      aria-roledescription="carousel"
      aria-label={t("heroTitle")}
      onKeyDown={onKeyDown}
      onPointerMove={parallax}
      onPointerLeave={() => { motion.current.tx = motion.current.ty = 0; kick(); }}
      style={{ backgroundColor: current.tint }}
      // isolate: the carousel's internal z-index must not compete with the header and its menus
      className="relative isolate -mt-16 h-[calc(100svh-4rem)] max-h-[58rem] min-h-[40rem] overflow-hidden transition-colors duration-1000 md:h-svh"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(65%_60%_at_60%_40%,rgba(255,255,255,0.65),transparent_72%)]" />
      <p aria-hidden style={follow(-30)} className="pointer-events-none absolute inset-x-0 top-[44%] select-none text-center font-serif text-[30vw] !font-extralight leading-none text-ink/5 md:left-[16%] md:top-[26%] md:text-[21vw]">
        LUMORA
      </p>
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {tiles.map((tile) => (
          <span key={tile.position} style={follow(tile.depth)} className={cn("absolute scale-50 rounded-3xl border border-white/60 bg-gradient-to-br from-white/60 to-white/10 shadow-xl shadow-black/5 md:scale-100", tile.position)} />
        ))}
      </div>

      {/* The stage: horizontal drag turns the table, vertical drag still scrolls the page. */}
      <div
        className="peer/stage absolute inset-0 touch-pan-y select-none md:cursor-grab md:active:cursor-grabbing"
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        {slides.map((slide, index) => (
          <div
            key={slide.product.id}
            ref={(element) => { models.current[index] = element; }}
            data-slide={index}
            aria-hidden={index !== active}
            // Stacked until the first measurement places them.
            style={index === 0 ? undefined : { opacity: 0 }}
            className="absolute -bottom-[3%] left-1/2 aspect-[760/980] h-[62%] origin-bottom md:left-[60%] md:h-[72%]"
          >
            <Image src={slide.model} alt={index === active ? slide.product.name : ""} fill draggable={false} priority={index < 2 || index === total - 1} sizes="(min-width: 768px) 520px, 80vw" className="object-contain object-bottom [mask-image:linear-gradient(#000_66%,transparent_96%)]" />
          </div>
        ))}
      </div>

      <span ref={cursor} aria-hidden className="pointer-events-none absolute left-0 top-0 z-[120] hidden opacity-0 transition-opacity peer-hover/stage:opacity-100 md:block">
        <span className="flex size-20 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center gap-1 rounded-full bg-ink/85 text-[10px] font-semibold uppercase tracking-widest text-canvas">
          <MoveHorizontal className="size-4" />
          {t("drag")}
        </span>
      </span>

      <div className="pointer-events-none absolute inset-x-0 top-0 z-[110] px-5 pt-[5.5rem] md:px-[5vw] md:pt-[calc(4rem+8vh)]">
        <p className="text-xs font-medium uppercase tracking-[0.14em]">{t("heroEyebrow")}</p>
        <h1 className="mt-3 max-w-[7em] font-serif text-5xl !font-extralight uppercase italic leading-[0.9] md:mt-5 md:text-[clamp(4rem,7vw,7.5rem)]">{t("heroTitle")}</h1>
        <p className="mt-5 hidden max-w-xs text-sm md:block">{t("heroText")}</p>
        <Button asChild size="lg" className="pointer-events-auto mt-4 md:mt-7">
          <Link href="/product">{t("shopNow")}</Link>
        </Button>
      </div>

      <div aria-live="polite" className="absolute inset-x-3 bottom-20 z-[110] rounded-2xl bg-surface/75 p-3 shadow-xl shadow-black/10 backdrop-blur-xl md:inset-x-auto md:bottom-24 md:right-[4vw] md:w-72">
        <div key={current.product.id} className="grid animate-rise grid-cols-[auto_1fr_auto] items-center gap-3 md:grid-cols-[auto_1fr]">
          <Image src={current.product.images.primary} alt="" sizes="64px" className="h-14 w-12 rounded-lg object-cover object-top md:h-16 md:w-14" />
          <Link href={`/product/${current.product.slug}`} className="min-w-0">
            <span className="block truncate text-sm font-medium">{current.product.name}</span>
            <span className="hidden text-xs text-muted md:block">{current.product.color}</span>
            <Price product={current.product} />
          </Link>
          <Button variant="outline" className="border-line px-4 md:col-span-2" onClick={() => openQuickView(current.product.id)}>{t("viewProduct")}</Button>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-3 bottom-4 z-[110] grid grid-cols-1 items-center justify-items-center md:inset-x-[5vw] md:grid-cols-[1fr_auto_1fr]">
        <span className="hidden justify-self-start text-xs uppercase tracking-[0.14em] md:block">{String(active + 1).padStart(2, "0")} — {String(total).padStart(2, "0")} / {t("hint")}</span>
        <div className="pointer-events-auto flex items-center gap-3">
          <button type="button" className={arrow} aria-label={t("previous")} onClick={() => step(-1)}><ChevronLeft className="size-4" /></button>
          <div className="flex">
            {slides.map((slide, index) => (
              <button key={slide.product.id} type="button" aria-label={slide.product.name} aria-current={index === active} onClick={() => show(index)} className="grid h-11 place-items-center px-0.5">
                <span className={cn("block h-[3px] rounded-full transition-all duration-500", index === active ? "w-8 bg-ink" : "w-3 bg-ink/20 md:w-5")} />
              </button>
            ))}
          </div>
          <button type="button" className={arrow} aria-label={t("next")} onClick={() => step(1)}><ChevronRight className="size-4" /></button>
        </div>
        <span className="hidden justify-self-end text-xs uppercase tracking-[0.14em] md:block">{t("scrollDown")} ↓</span>
      </div>
    </section>
  );
}
