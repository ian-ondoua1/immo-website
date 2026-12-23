import type { Forfait } from "@/lib/types";

export const forfaits: Forfait[] = [
  {
    id: "essentiel",
    nom: { fr: "Essentiel", en: "Essential" },
    prixFcfa: null, // [À COMPLÉTER]
    periode: "mois",
    avantages: [
      { fr: "Musculation et cardio", en: "Weight training and cardio" },
      { fr: "Accès de 6h à 20h", en: "Access from 6am to 8pm" },
      { fr: "Carte d'accès dans l'application", en: "Access card in the app" },
    ],
  },
  {
    id: "complet",
    nom: { fr: "Complet", en: "Complete" },
    prixFcfa: null, // [À COMPLÉTER]
    periode: "mois",
    misEnAvant: true,
    avantages: [
      { fr: "Tout l'Essentiel", en: "Everything in Essential" },
      { fr: "Cours collectifs illimités", en: "Unlimited group classes" },
      { fr: "1 hammam par semaine", en: "1 hammam session per week" },
    ],
  },
  {
    id: "premium",
    nom: { fr: "Premium Bien-être", en: "Premium Wellness" },
    prixFcfa: null, // [À COMPLÉTER]
    periode: "mois",
    avantages: [
      { fr: "Tout le Complet", en: "Everything in Complete" },
      { fr: "Hammam et sauna illimités", en: "Unlimited hammam and sauna" },
      { fr: "1 massage par mois", en: "1 massage per month" },
      {
        fr: "Programme personnalisé avec un coach",
        en: "Personalised programme with a coach",
      },
    ],
  },
];
