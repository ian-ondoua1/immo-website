import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Apparition au défilement en CSS pur (animation-timeline: view(), voir globals.css).
 * Le contenu est toujours visible par défaut : sans JavaScript, sur un réseau lent ou dans un
 * navigateur qui ne gère pas l'animation, rien n'est masqué. Coupé en mode « réduire les animations ».
 */
export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("reveal", className)}>{children}</div>;
}
