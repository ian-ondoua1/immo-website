import type { Metadata } from "next";
import { routing } from "@/i18n/routing";
import type { JourSemaine, Locale, Salle, SiteInfo } from "./types";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(
  /\/$/,
  "",
);

/** Liens alternatifs fr/en (hreflang) et canonical pour un chemin sans préfixe de langue. */
export function alternates(locale: Locale, path: string): Metadata["alternates"] {
  const languages = Object.fromEntries(routing.locales.map((l) => [l, `/${l}${path}`]));
  return {
    canonical: `/${locale}${path}`,
    languages: { ...languages, "x-default": `/${routing.defaultLocale}${path}` },
  };
}

export function pageMetadata({
  locale,
  path,
  title,
  description,
  siteName,
}: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  siteName: string;
}): Metadata {
  return {
    title,
    description,
    alternates: alternates(locale, path),
    openGraph: {
      type: "website",
      siteName,
      title,
      description,
      url: `/${locale}${path}`,
      locale: locale === "fr" ? "fr_FR" : "en_GB",
      images: [{ url: `/api/og?locale=${locale}`, width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

const DAY_NAMES: Record<JourSemaine, string> = {
  1: "Monday",
  2: "Tuesday",
  3: "Wednesday",
  4: "Thursday",
  5: "Friday",
  6: "Saturday",
  7: "Sunday",
};

/** JSON-LD schema.org HealthClub, une entrée par salle. */
export function healthClubJsonLd(salles: Salle[], site: SiteInfo, locale: Locale) {
  const sameAs = Object.values(site.reseaux).filter((u): u is string => !!u);
  return {
    "@context": "https://schema.org",
    "@graph": salles.map((s) => ({
      "@type": "HealthClub",
      "@id": `${SITE_URL}/${locale}/salles/${s.slug}#club`,
      name: `${site.nom} ${s.nom}`,
      url: `${SITE_URL}/${locale}`,
      telephone: s.telephones,
      ...(site.email && { email: site.email }),
      foundingDate: site.dateOuverture,
      address: {
        "@type": "PostalAddress",
        streetAddress: s.adresse[locale],
        addressLocality: s.ville,
        addressCountry: "CM",
      },
      // geo : [À COMPLÉTER] — ajouté automatiquement dès que salle.geo est renseigné.
      ...(s.geo && {
        geo: { "@type": "GeoCoordinates", latitude: s.geo.lat, longitude: s.geo.lng },
      }),
      openingHoursSpecification: s.ouverture.map((p) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: p.jours.map((j) => DAY_NAMES[j]),
        opens: p.ouvre,
        closes: p.ferme,
      })),
      ...(s.photos.length > 0 && { image: s.photos.map((p) => `${SITE_URL}${p}`) }),
      ...(sameAs.length > 0 && { sameAs }),
      hasMap: s.googleMapsUrl,
      paymentAccepted: "Cash, Mobile Money (MTN, Orange)",
    })),
  };
}

/** Sérialise un objet JSON-LD sans permettre de fermer la balise <script>. */
export function jsonLdString(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
