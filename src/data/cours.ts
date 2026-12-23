import type { Cours, I18n, JourSemaine } from "@/lib/types";
import { TO_COMPLETE } from "@/lib/constants";

/**
 * Données FICTIVES (mock) : les 4 cours du brief, répétés du lundi au samedi.
 * Le dimanche (fermeture à 13h), seul le cours du matin est proposé.
 * Coachs, durées et places : [À COMPLÉTER] avec le planning réel.
 */
type Modele = {
  type: string;
  nom: I18n;
  debut: string;
  dureeMin: number;
  places: number;
  inscrits: number;
};

const modeles: Modele[] = [
  {
    type: "cardio-intense",
    nom: { fr: "Cardio intense", en: "Intense cardio" },
    debut: "07:30",
    dureeMin: 60,
    places: 20,
    inscrits: 12,
  },
  {
    type: "renforcement",
    nom: { fr: "Renforcement musculaire", en: "Strength training" },
    debut: "12:30",
    dureeMin: 45,
    places: 15,
    inscrits: 6,
  },
  {
    type: "danse-fitness",
    nom: { fr: "Danse fitness", en: "Dance fitness" },
    debut: "17:30",
    dureeMin: 60,
    places: 20,
    inscrits: 20, // complet
  },
  {
    type: "circuit-training",
    nom: { fr: "Circuit training", en: "Circuit training" },
    debut: "18:30",
    dureeMin: 45,
    places: 15,
    inscrits: 9,
  },
];

const semaine: JourSemaine[] = [1, 2, 3, 4, 5, 6];

export const cours: Cours[] = [
  ...semaine.flatMap((jour) =>
    modeles.map((m) => ({
      id: `ngousso-${jour}-${m.debut.replace(":", "")}`,
      salle: "ngousso",
      coach: TO_COMPLETE,
      jour,
      ...m,
    })),
  ),
  {
    id: "ngousso-7-0730",
    salle: "ngousso",
    coach: TO_COMPLETE,
    jour: 7,
    ...modeles[0]!,
  },
];
