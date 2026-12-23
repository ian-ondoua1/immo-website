export type Locale = "fr" | "en";
export type I18n = Record<Locale, string>;

export type ServiceId =
  "musculation" | "cardio" | "cours" | "hammam" | "sauna" | "massage" | "coiffure" | "lifting";

/** 1 = lundi … 7 = dimanche (ISO 8601). */
export type JourSemaine = 1 | 2 | 3 | 4 | 5 | 6 | 7;

/** Horaires structurés : servent au JSON-LD et à l'affluence (ouvert / fermé). */
export type PlageOuverture = { jours: JourSemaine[]; ouvre: string; ferme: string };

export type Salle = {
  slug: string;
  nom: string;
  /** Adresse de rue (sans la ville). */
  adresse: I18n;
  quartier: string;
  ville: string;
  /** Horaires affichés. */
  horaires: { jours: I18n; heures: string }[];
  ouverture: PlageOuverture[];
  telephones: string[];
  googleMapsUrl: string;
  /** null = [À COMPLÉTER] */
  geo: { lat: number; lng: number } | null;
  photos: string[];
  services: ServiceId[];
  capacite: number;
  /** Vide = [À COMPLÉTER] */
  coachs: string[];
};

export type Forfait = {
  id: "essentiel" | "complet" | "premium";
  nom: I18n;
  prixFcfa: number | null; // null = [À COMPLÉTER]
  periode: "mois";
  avantages: I18n[];
  misEnAvant?: boolean;
};

export type Cours = {
  id: string;
  salle: string;
  /** Identifiant du type de cours, sert au filtre du planning. */
  type: string;
  nom: I18n;
  coach: string;
  debut: string; // "07:30"
  dureeMin: number;
  jour: JourSemaine;
  places: number;
  inscrits: number;
};

export type PrestationBienEtre = {
  id: ServiceId;
  nom: I18n;
  prixFcfa: number | null;
  dureeMin?: number;
  description: I18n;
};

export type NiveauAffluence = "calme" | "moyen" | "plein";

export type Affluence = {
  salle: string;
  personnes: number;
  capacite: number;
  niveau: NiveauAffluence;
  majA: string; // ISO 8601
  /** Ajout au contrat du brief : false hors des horaires d'ouverture. */
  ouvert: boolean;
};

export type SiteInfo = {
  nom: string;
  raisonSociale: string;
  dateOuverture: string;
  /** null = [À COMPLÉTER] */
  email: string | null;
  reseaux: Record<"facebook" | "youtube" | "instagram", string | null>;
  applications: Record<"googlePlay" | "appStore", string | null>;
  reservationAppartementsUrl: string | null;
};
