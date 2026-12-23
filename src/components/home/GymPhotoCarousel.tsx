"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Lightbox } from "@/components/ui/Lightbox";
import { cn } from "@/lib/cn";

const DELAY = 4500;

type Labels = {
  prev: string;
  next: string;
  goTo: string;
  open: string;
  close: string;
};

/**
 * Photos d'une salle en fondu enchaîné, une toutes les 4,5 s.
 * Se met en pause au survol, onglet caché ou hors écran, et ne défile pas
 * seule si l'utilisateur a demandé moins d'animations. Flèches + points pour
 * naviguer à la main. Avec une seule photo : image simple, aucun contrôle.
 * `labels.goTo` contient "{num}", remplacé par le numéro de la photo.
 */
export function GymPhotoCarousel({
  photos,
  alt,
  sizes,
  labels,
}: {
  photos: string[];
  alt: string;
  sizes: string;
  labels: Labels;
}) {
  const [index, setIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const hovered = useRef(false);
  const visible = useRef(true);
  const auto = useRef(true);
  const timer = useRef<number | undefined>(undefined);

  const go = useCallback(
    (target: number) => setIndex(((target % photos.length) + photos.length) % photos.length),
    [photos.length],
  );

  const schedule = useCallback(() => {
    window.clearTimeout(timer.current);
    if (!auto.current || photos.length < 2) return;
    timer.current = window.setTimeout(function tick() {
      if (!hovered.current && visible.current && !document.hidden) {
        setIndex((i) => (i + 1) % photos.length);
      }
      timer.current = window.setTimeout(tick, DELAY);
    }, DELAY);
  }, [photos.length]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) auto.current = false;
    schedule();
    return () => window.clearTimeout(timer.current);
  }, [schedule]);

  // Défilement seulement quand la carte est à l'écran.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const io = new IntersectionObserver(([entry]) => (visible.current = entry.isIntersecting), {
      threshold: 0.3,
    });
    io.observe(root);
    return () => io.disconnect();
  }, []);

  // Une action de l'utilisateur relance le compte à rebours.
  const userGo = (target: number) => {
    go(target);
    schedule();
  };

  if (photos.length === 0) return null;
  if (photos.length === 1) {
    return (
      <>
        <button
          type="button"
          aria-label={labels.open.replace("{num}", "1")}
          onClick={() => setZoomed(true)}
          className="absolute inset-0 cursor-zoom-in"
        >
          <Image
            src={photos[0]}
            alt={alt}
            fill
            sizes={sizes}
            quality={85}
            className="object-cover"
          />
        </button>
        {zoomed && (
          <Lightbox
            photos={photos}
            alt={alt}
            start={0}
            onClose={() => setZoomed(false)}
            labels={labels}
          />
        )}
      </>
    );
  }

  const arrow =
    "on-dark absolute top-1/2 z-10 grid size-10 -translate-y-1/2 place-items-center border border-white/25 bg-black/45 text-white backdrop-blur-sm transition-colors hover:border-brand-red-light";

  return (
    <div
      ref={rootRef}
      className="absolute inset-0"
      onPointerEnter={(e) => e.pointerType === "mouse" && (hovered.current = true)}
      onPointerLeave={() => (hovered.current = false)}
    >
      {photos.map((src, i) => (
        <Image
          key={src}
          src={src}
          alt={i === index ? alt : ""}
          fill
          sizes={sizes}
          quality={85}
          priority={i === 0}
          className={cn(
            "object-cover transition-opacity duration-700 motion-reduce:transition-none",
            i === index ? "opacity-100" : "opacity-0",
          )}
          aria-hidden={i !== index}
        />
      ))}

      {/* Clic sur la photo : ouverture en grand (sous les flèches et les points, qui gardent la main). */}
      <button
        type="button"
        aria-label={labels.open.replace("{num}", String(index + 1))}
        onClick={() => setZoomed(true)}
        className="absolute inset-0 cursor-zoom-in"
      />

      {zoomed && (
        <Lightbox
          photos={photos}
          alt={alt}
          start={index}
          onClose={() => setZoomed(false)}
          labels={labels}
        />
      )}

      <button
        type="button"
        aria-label={labels.prev}
        onClick={() => userGo(index - 1)}
        className={cn(arrow, "left-3")}
      >
        <ChevronLeft aria-hidden="true" className="size-5" />
      </button>
      <button
        type="button"
        aria-label={labels.next}
        onClick={() => userGo(index + 1)}
        className={cn(arrow, "right-3")}
      >
        <ChevronRight aria-hidden="true" className="size-5" />
      </button>

      <div className="absolute inset-x-0 bottom-3 z-10 flex justify-center gap-2">
        {photos.map((src, i) => (
          <button
            key={src}
            type="button"
            aria-label={labels.goTo.replace("{num}", String(i + 1))}
            aria-current={i === index}
            onClick={() => userGo(i)}
            className="grid size-6 place-items-center"
          >
            <span
              aria-hidden="true"
              className={cn(
                "size-2 rounded-full transition-colors",
                i === index ? "bg-brand-red" : "bg-white/55",
              )}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
