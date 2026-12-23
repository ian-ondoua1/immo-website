import Image from "next/image";
import type { ReactNode } from "react";

/**
 * Illustrations au trait blanc + détails rouges, sur fond sombre avec halo rouge.
 * Passer `photo` (chemin dans /public/images) pour les remplacer par une vraie photo.
 */
const W = "#FFFFFF";
const R = "#E10600";

const stroke = {
  fill: "none",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

export type IllustrationId = "musculation" | "cours" | "hammam" | "massage" | "coiffure";

const drawings: Record<IllustrationId, ReactNode> = {
  // Haltère
  musculation: (
    <>
      <line x1="20" y1="32" x2="44" y2="32" stroke={W} {...stroke} />
      <rect x="13" y="20" width="7" height="24" stroke={R} {...stroke} />
      <rect x="44" y="20" width="7" height="24" stroke={R} {...stroke} />
      <rect x="7" y="25" width="6" height="14" stroke={W} {...stroke} />
      <rect x="51" y="25" width="6" height="14" stroke={W} {...stroke} />
    </>
  ),
  // Groupe
  cours: (
    <>
      <circle cx="18" cy="25" r="5" stroke={W} {...stroke} />
      <path d="M8 47c0-6.5 4.5-11 10-11 2.8 0 5.2 1 7 2.8" stroke={W} {...stroke} />
      <circle cx="46" cy="25" r="5" stroke={W} {...stroke} />
      <path d="M56 47c0-6.5-4.5-11-10-11-2.8 0-5.2 1-7 2.8" stroke={W} {...stroke} />
      <circle cx="32" cy="19" r="6" stroke={R} {...stroke} />
      <path d="M21 47c0-8 5-13.5 11-13.5S43 39 43 47" stroke={R} {...stroke} />
    </>
  ),
  // Vapeur
  hammam: (
    <>
      <path d="M24 33c-3-3 3-6 0-9s3-6 0-9" stroke={W} {...stroke} />
      <path d="M32 33c-3-3 3-6 0-9s3-6 0-9" stroke={W} {...stroke} />
      <path d="M40 33c-3-3 3-6 0-9s3-6 0-9" stroke={W} {...stroke} />
      <path d="M12 40h40" stroke={R} {...stroke} />
      <path d="M16 40c0 7 7 11 16 11s16-4 16-11" stroke={R} {...stroke} />
    </>
  ),
  // Massage
  massage: (
    <>
      <circle cx="15" cy="34" r="4.5" stroke={W} {...stroke} />
      <path d="M21 37h27c2.5 0 4.5-1 5-3" stroke={W} {...stroke} />
      <path d="M8 43h48M13 43v8M51 43v8" stroke={W} {...stroke} />
      <path d="M27 27c1.5-4 6.5-4 8 0M38 27c1.5-4 6.5-4 8 0" stroke={R} {...stroke} />
      <path d="M31 17v4M42 17v4" stroke={R} {...stroke} />
    </>
  ),
  // Ciseaux
  coiffure: (
    <>
      <circle cx="21" cy="21" r="6" stroke={R} {...stroke} />
      <circle cx="21" cy="43" r="6" stroke={R} {...stroke} />
      <path d="M50 14 25.5 38.5M38.5 38.5 50 50M25.5 25.5 32 32" stroke={W} {...stroke} />
      <circle cx="32" cy="32" r="1.8" fill={R} />
    </>
  ),
};

export function DayIllustration({
  id,
  photo,
  alt,
  cutout = false,
}: {
  id: IllustrationId;
  photo?: string;
  alt?: string;
  /** Photo détourée (fond transparent) : affichée entière dans le même cadre que les dessins. */
  cutout?: boolean;
}) {
  if (photo && cutout) {
    // Même cadre 4:3 et même halo que les dessins : toutes les cartes gardent la même taille,
    // quel que soit le format de la photo (object-contain : jamais coupée ni déformée).
    return (
      <div className="relative aspect-[4/3] overflow-hidden bg-[#101010]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_58%,rgba(225,6,0,.38),transparent_62%)]" />
        <div className="absolute inset-[12%]">
          <Image
            src={photo}
            alt={alt ?? ""}
            fill
            sizes="(min-width: 1024px) 15vw, 60vw"
            className="object-contain drop-shadow-[0_12px_18px_rgba(0,0,0,.6)]"
          />
        </div>
        <span className="bg-brand-red absolute bottom-4 left-4 h-[3px] w-8" />
      </div>
    );
  }
  if (photo) {
    return (
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={photo}
          alt={alt ?? ""}
          fill
          sizes="(min-width: 1024px) 20vw, 78vw"
          className="object-cover"
        />
      </div>
    );
  }
  return (
    <div aria-hidden="true" className="relative aspect-[4/3] overflow-hidden bg-[#101010]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_58%,rgba(225,6,0,.38),transparent_62%)]" />
      <svg
        viewBox="0 0 64 64"
        className="absolute top-1/2 left-1/2 size-24 -translate-x-1/2 -translate-y-1/2"
      >
        {drawings[id]}
      </svg>
      <span className="bg-brand-red absolute bottom-4 left-4 h-[3px] w-8" />
    </div>
  );
}
