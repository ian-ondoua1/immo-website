"use client";

import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

const DELAY = 4000;

type Labels = { list: string; pause: string; play: string; prev: string; next: string };

/**
 * Liste horizontale qui avance d'une carte toutes les 4 s, puis revient au début.
 * Se met en pause au survol, au focus clavier, au toucher, hors écran, onglet caché,
 * et ne démarre pas seule si l'utilisateur a demandé moins d'animations.
 * Les boutons permettent de l'arrêter (WCAG 2.2.2) et d'avancer à la main.
 */
export function DayCarousel({ labels, children }: { labels: Labels; children: ReactNode }) {
  const listRef = useRef<HTMLOListElement>(null);
  const [playing, setPlaying] = useState(true);
  const [reduceMotion, setReduceMotion] = useState(false);
  const hovered = useRef(false);
  const focused = useRef(false);
  const visible = useRef(false);
  const timer = useRef<number | undefined>(undefined);

  const go = useCallback(
    (dir: 1 | -1) => {
      const list = listRef.current;
      if (!list) return;
      const items = Array.from(list.children) as HTMLElement[];
      if (!items.length) return;
      const pad = parseFloat(getComputedStyle(list).scrollPaddingLeft) || 0;
      const pos = list.scrollLeft + pad;
      // Carte actuellement alignée à gauche (tolérance de quelques px pour les arrondis).
      let current = items.findIndex((el) => el.offsetLeft >= pos - 4);
      if (current < 0) current = items.length - 1;
      const atEnd = list.scrollLeft + list.clientWidth >= list.scrollWidth - 4;
      let target = current + dir;
      if (dir === 1 && atEnd) target = 0;
      if (target < 0) target = items.length - 1;
      if (target >= items.length) target = 0;
      list.scrollTo({
        left: items[target].offsetLeft - pad,
        behavior: reduceMotion ? "auto" : "smooth",
      });
    },
    [reduceMotion],
  );

  const schedule = useCallback(() => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(function tick() {
      const paused = hovered.current || focused.current || !visible.current || document.hidden;
      if (!paused) go(1);
      timer.current = window.setTimeout(tick, DELAY);
    }, DELAY);
  }, [go]);

  // Animations réduites : pas de défilement automatique (l'utilisateur peut le lancer).
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      setReduceMotion(true);
      setPlaying(false);
    }
  }, []);

  // Défilement seulement quand la frise est à l'écran.
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const io = new IntersectionObserver(([entry]) => (visible.current = entry.isIntersecting), {
      threshold: 0.4,
    });
    io.observe(list);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) {
      window.clearTimeout(timer.current);
      return;
    }
    schedule();
    return () => window.clearTimeout(timer.current);
  }, [playing, schedule]);

  // Une action de l'utilisateur relance le compte à rebours de 4 s.
  const userAction = () => {
    if (playing) schedule();
  };

  const btn =
    "border-line-strong hover:border-brand-red-light grid size-11 place-items-center border text-white transition-colors";

  return (
    <div>
      <ol
        ref={listRef}
        aria-label={labels.list}
        tabIndex={0}
        onPointerEnter={(e) => e.pointerType === "mouse" && (hovered.current = true)}
        onPointerLeave={() => (hovered.current = false)}
        // Pause au focus clavier seulement : un toucher sur mobile ne bloque pas le défilement.
        onFocus={(e) => (focused.current = e.target.matches(":focus-visible"))}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) focused.current = false;
        }}
        onPointerDown={userAction}
        onWheel={userAction}
        onTouchStart={userAction}
        className="relative -mx-5 mt-14 flex snap-x snap-mandatory scroll-px-5 [scrollbar-width:none] gap-4 overflow-x-auto px-5 pb-1 md:-mx-8 md:scroll-px-8 md:px-8 lg:mx-0 lg:scroll-px-0 lg:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </ol>

      <div className="mt-6 flex justify-end gap-2">
        <button
          type="button"
          aria-label={labels.prev}
          onClick={() => {
            go(-1);
            userAction();
          }}
          className={btn}
        >
          <ChevronLeft aria-hidden="true" className="size-5" />
        </button>
        <button
          type="button"
          aria-label={playing ? labels.pause : labels.play}
          onClick={() => setPlaying((p) => !p)}
          className={btn}
        >
          {playing ? (
            <Pause aria-hidden="true" className="size-5" />
          ) : (
            <Play aria-hidden="true" className="size-5" />
          )}
        </button>
        <button
          type="button"
          aria-label={labels.next}
          onClick={() => {
            go(1);
            userAction();
          }}
          className={btn}
        >
          <ChevronRight aria-hidden="true" className="size-5" />
        </button>
      </div>
    </div>
  );
}
