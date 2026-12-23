import type { Salle } from "@/lib/types";

/**
 * Une seule salle connue pour l'instant. Ajouter les autres salles ici :
 * tout le site (accueil, planning, pages salles, sitemap, JSON-LD) s'adapte.
 */
export const salles: Salle[] = [
  {
    slug: "ngousso",
    nom: "Ngousso",
    adresse: {
      fr: "Maetur Ngousso, derrière l'Hôpital Gynéco-Obstétrique",
      en: "Maetur Ngousso, behind the Gynaecology and Obstetrics Hospital",
    },
    quartier: "Ngousso",
    ville: "Yaoundé",
    horaires: [
      { jours: { fr: "Lundi – samedi", en: "Monday – Saturday" }, heures: "06:00 – 20:00" },
      { jours: { fr: "Dimanche", en: "Sunday" }, heures: "06:00 – 13:00" },
    ],
    ouverture: [
      { jours: [1, 2, 3, 4, 5, 6], ouvre: "06:00", ferme: "20:00" },
      { jours: [7], ouvre: "06:00", ferme: "13:00" },
    ],
    telephones: ["+237 698 76 40 72", "+237 655 942 151"],
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=" +
      encodeURIComponent("Complexe Immofitness Club, Ngousso, Yaoundé"),
    geo: null, // [À COMPLÉTER] coordonnées GPS
    // Autres photos du club à ajouter (WebP dans /public/images) : la 1re sert de couverture.
    photos: [
      "/images/salle-ngousso.jpg",
      "/images/salle-ngousso-vue-ensemble.jpg",
      "/images/salle-ngousso-cardio.jpg",
      "/images/salle-ngousso-musculation.jpg",
    ],
    services: [
      "musculation",
      "cardio",
      "cours",
      "hammam",
      "sauna",
      "massage",
      "coiffure",
      "lifting",
    ],
    capacite: 120, // valeur fictive [À COMPLÉTER]
    coachs: [], // [À COMPLÉTER] noms des coachs
  },
];
