import type { Forfait } from "./types";

export type Objectif = "poids" | "muscle" | "detente";
export type Frequence = "low" | "mid" | "daily";
export type Raison = "detente" | "low" | "daily" | "default";

export const OBJECTIFS: Objectif[] = ["poids", "muscle", "detente"];
export const FREQUENCES: Frequence[] = ["low", "mid", "daily"];

/** Logique du quiz (§6.1 du brief). */
export function recommander(
  objectif: Objectif,
  frequence: Frequence,
): { forfait: Forfait["id"]; raison: Raison } {
  if (objectif === "detente") return { forfait: "premium", raison: "detente" };
  if (frequence === "low") return { forfait: "essentiel", raison: "low" };
  if (frequence === "daily") return { forfait: "premium", raison: "daily" };
  return { forfait: "complet", raison: "default" };
}
