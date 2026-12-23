"use client";

import Image from "next/image";
import { useState } from "react";
import { Lightbox, type LightboxLabels } from "@/components/ui/Lightbox";
import { cn } from "@/lib/cn";

/**
 * Grille de photos d'une salle (1 grande + carrés) : un clic ouvre la photo
 * en grand dans la visionneuse, où l'on peut faire défiler les autres.
 * `labels.open` contient "{num}", remplacé par le numéro de la photo.
 */
export function GymGallery({
  photos,
  alt,
  label,
  labels,
}: {
  photos: string[];
  alt: string;
  label: string;
  labels: LightboxLabels & { open: string };
}) {
  const [opened, setOpened] = useState<number | null>(null);

  return (
    <>
      <div aria-label={label} role="group" className="grid grid-cols-2 gap-4">
        {photos.slice(0, 5).map((src, i) => (
          <button
            key={src}
            type="button"
            aria-label={labels.open.replace("{num}", String(i + 1))}
            onClick={() => setOpened(i)}
            className={cn(
              "group relative cursor-zoom-in",
              i === 0 ? "col-span-2 aspect-[16/9]" : "aspect-square",
            )}
          >
            <Image
              src={src}
              alt={`${alt} ${i + 1}`}
              fill
              sizes={i === 0 ? "(min-width: 1024px) 800px, 100vw" : "(min-width: 1024px) 400px, 60vw"}
              quality={85}
              priority={i === 0}
              className="object-cover transition-opacity group-hover:opacity-85"
              draggable={false}
            />
          </button>
        ))}
      </div>

      {opened !== null && (
        <Lightbox
          photos={photos}
          alt={alt}
          start={opened}
          onClose={() => setOpened(null)}
          labels={labels}
        />
      )}
    </>
  );
}
