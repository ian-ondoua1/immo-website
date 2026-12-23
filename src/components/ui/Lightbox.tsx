"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

export type LightboxLabels = { prev: string; next: string; close: string };

/**
 * Visionneuse plein écran : photo en grand sur fond noir, flèches (ou ← / →)
 * pour passer aux autres, Échap, croix ou clic sur le fond pour fermer.
 * Montée uniquement quand elle est ouverte : le parent la retire pour fermer.
 */
export function Lightbox({
  photos,
  alt,
  start,
  onClose,
  labels,
}: {
  photos: string[];
  alt: string;
  start: number;
  onClose: () => void;
  labels: LightboxLabels;
}) {
  const [index, setIndex] = useState(start);
  const closeRef = useRef<HTMLButtonElement>(null);

  const go = useCallback(
    (dir: 1 | -1) => setIndex((i) => (i + dir + photos.length) % photos.length),
    [photos.length],
  );

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "ArrowRight") go(1);
    };
    document.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [go, onClose]);

  const btn =
    "grid size-11 place-items-center border border-white/25 bg-black/50 text-white backdrop-blur-sm transition-colors hover:border-brand-red-light";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={alt}
      className="on-dark fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="absolute inset-x-3 top-16 bottom-16 md:inset-x-16"
        onClick={(e) => e.stopPropagation()}
      >
        <Image
          key={photos[index]}
          src={photos[index]}
          alt={`${alt} ${index + 1}`}
          fill
          sizes="100vw"
          quality={85}
          className="object-contain"
          draggable={false}
        />
      </div>

      <button
        ref={closeRef}
        type="button"
        aria-label={labels.close}
        onClick={onClose}
        className={cn(btn, "absolute top-3 right-3")}
      >
        <X aria-hidden="true" className="size-5" />
      </button>

      {photos.length > 1 && (
        <>
          <button
            type="button"
            aria-label={labels.prev}
            onClick={(e) => {
              e.stopPropagation();
              go(-1);
            }}
            className={cn(btn, "absolute top-1/2 left-3 -translate-y-1/2")}
          >
            <ChevronLeft aria-hidden="true" className="size-5" />
          </button>
          <button
            type="button"
            aria-label={labels.next}
            onClick={(e) => {
              e.stopPropagation();
              go(1);
            }}
            className={cn(btn, "absolute top-1/2 right-3 -translate-y-1/2")}
          >
            <ChevronRight aria-hidden="true" className="size-5" />
          </button>
          <p className="absolute bottom-5 left-1/2 -translate-x-1/2 text-sm font-bold text-white/85">
            {index + 1} / {photos.length}
          </p>
        </>
      )}
    </div>
  );
}
