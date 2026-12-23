/**
 * Point d'accès unique aux données du site.
 * V1 : lit les fichiers mock de /src/data.
 * V2 : remplacer le corps de ces fonctions par des appels à l'API de l'application de gestion,
 * sans toucher aux composants.
 */
import { z } from "zod";
import { cours } from "@/data/cours";
import { forfaits } from "@/data/forfaits";
import { prestations } from "@/data/bienEtre";
import { salles } from "@/data/salles";
import { site } from "@/data/site";
import { localNow, toMinutes } from "./time";
import type {
  Affluence,
  Cours,
  Forfait,
  NiveauAffluence,
  PrestationBienEtre,
  Salle,
  SiteInfo,
} from "./types";

export function getSiteInfo(): SiteInfo {
  return site;
}

export async function getSalles(): Promise<Salle[]> {
  return salles;
}

export async function getSalle(slug: string): Promise<Salle | null> {
  return salles.find((s) => s.slug === slug) ?? null;
}

export async function getPlans(): Promise<Forfait[]> {
  return forfaits;
}

export async function getPrestations(): Promise<PrestationBienEtre[]> {
  return prestations;
}

/**
 * Cours d'une salle (toutes si `salle` est absent).
 * Avec `date` : seulement les cours de ce jour-là (heure de Yaoundé). Sans : toute la semaine.
 */
export async function getClasses(salle?: string, date?: Date): Promise<Cours[]> {
  const jour = date ? localNow(date).jour : null;
  return cours
    .filter((c) => (!salle || c.salle === salle) && (jour === null || c.jour === jour))
    .sort((a, b) => a.jour - b.jour || toMinutes(a.debut) - toMinutes(b.debut));
}

// ---------------------------------------------------------------------------
// Affluence
// ---------------------------------------------------------------------------

const affluenceSchema = z.object({
  salle: z.string(),
  personnes: z.number().int().nonnegative(),
  capacite: z.number().int().positive(),
  niveau: z.enum(["calme", "moyen", "plein"]),
  majA: z.string(),
  ouvert: z.boolean().optional(),
});

export function niveauFromRatio(ratio: number): NiveauAffluence {
  if (ratio < 0.4) return "calme";
  if (ratio < 0.75) return "moyen";
  return "plein";
}

/** V1 : affluence simulée selon l'heure (pics vers 7h et 18h30). */
export function simulateAffluence(salle: Salle, now: Date = new Date()): Affluence {
  const { jour, minutes } = localNow(now);
  const plage = salle.ouverture.find((p) => p.jours.includes(jour));
  const ouvert = !!plage && minutes >= toMinutes(plage.ouvre) && minutes < toMinutes(plage.ferme);

  let ratio = 0;
  if (ouvert) {
    const h = minutes / 60;
    const pic = (centre: number, largeur: number, hauteur: number) =>
      hauteur * Math.exp(-((h - centre) ** 2) / (2 * largeur ** 2));
    ratio = 0.12 + pic(7, 1, 0.55) + pic(18.5, 1.2, 0.7);
    if (jour === 7) ratio *= 0.7;
    // Petite variation stable par tranche de 10 minutes.
    const graine = Math.sin((Math.floor(minutes / 10) + jour * 1000) * 12.9898) * 43758.5453;
    const bruit = graine - Math.floor(graine);
    ratio = Math.min(0.98, Math.max(0.03, ratio + (bruit - 0.5) * 0.08));
  }

  return {
    salle: salle.slug,
    personnes: Math.round(ratio * salle.capacite),
    capacite: salle.capacite,
    niveau: niveauFromRatio(ratio),
    majA: now.toISOString(),
    ouvert,
  };
}

/**
 * Affluence en direct. Si AFFLUENCE_API_URL est défini (V2), lit l'API de l'application de gestion ;
 * sinon simule. Renvoie null si la salle est inconnue ou si l'API ne répond pas.
 */
export async function getAffluence(slug: string): Promise<Affluence | null> {
  const salle = await getSalle(slug);
  if (!salle) return null;

  const apiUrl = process.env.AFFLUENCE_API_URL;
  if (!apiUrl) return simulateAffluence(salle);

  try {
    const url = new URL(apiUrl);
    url.searchParams.set("salle", slug);
    const res = await fetch(url, { next: { revalidate: 30 } });
    if (!res.ok) return null;
    const data = affluenceSchema.parse(await res.json());
    return { ...data, ouvert: data.ouvert ?? true };
  } catch {
    return null;
  }
}
