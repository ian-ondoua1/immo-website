import type { PrestationBienEtre } from "@/lib/types";

/** Prix et durées : [À COMPLÉTER] avec la grille tarifaire du client. */
export const prestations: PrestationBienEtre[] = [
  {
    id: "hammam",
    nom: { fr: "Hammam", en: "Hammam" },
    prixFcfa: null,
    description: {
      fr: "Bain de vapeur chaude pour détendre le corps et récupérer après l'effort.",
      en: "A hot steam bath to relax your body and recover after training.",
    },
  },
  {
    id: "sauna",
    nom: { fr: "Sauna", en: "Sauna" },
    prixFcfa: null,
    description: {
      fr: "Chaleur sèche pour relâcher les tensions et mieux récupérer.",
      en: "Dry heat to release tension and recover better.",
    },
  },
  {
    id: "massage",
    nom: { fr: "Massage", en: "Massage" },
    prixFcfa: null,
    description: {
      fr: "Détendre les muscles, relâcher la pression.",
      en: "Loosen your muscles and release the pressure.",
    },
  },
  {
    id: "coiffure",
    nom: { fr: "Coiffure mixte", en: "Unisex hair salon" },
    prixFcfa: null,
    description: {
      fr: "Salon de coiffure pour hommes et femmes : repartir prêt pour la journée.",
      en: "A hair salon for men and women: leave ready for the day.",
    },
  },
  {
    id: "lifting",
    nom: { fr: "Lifting", en: "Lifting" },
    prixFcfa: null,
    description: {
      fr: "Soin lifting. Détail de la prestation : [À COMPLÉTER].",
      en: "Lifting treatment. Treatment details: [À COMPLÉTER].",
    },
  },
];
