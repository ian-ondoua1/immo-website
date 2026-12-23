import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import type { Tone } from "./Section";

export function SectionTitle({
  id,
  eyebrow,
  title,
  intro,
  as: Tag = "h2",
  tone = "ink",
  className,
}: {
  id?: string;
  eyebrow?: ReactNode;
  title: ReactNode;
  intro?: ReactNode;
  as?: "h1" | "h2";
  tone?: Tone;
  className?: string;
}) {
  return (
    <div className={cn("max-w-3xl", className)}>
      {eyebrow && (
        <p
          className={cn(
            "eyebrow mb-4",
            tone === "white" && "text-brand-red",
            tone === "red" && "text-white",
          )}
        >
          {eyebrow}
        </p>
      )}
      <Tag id={id} className={Tag === "h1" ? "h1" : "h2"}>
        {title}
      </Tag>
      {intro && (
        <p
          className={cn(
            "mt-6 text-lg",
            tone === "white" ? "text-[#444]" : tone === "red" ? "text-white" : "text-muted-2",
          )}
        >
          {intro}
        </p>
      )}
    </div>
  );
}

/** Rendu des mots mis en valeur en rouge dans les titres (balise <red> des messages). */
export const red = (chunks: ReactNode) => <span className="text-brand-red">{chunks}</span>;
