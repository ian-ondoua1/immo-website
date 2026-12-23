import type { Metadata, Viewport } from "next";
import { Anton, Inter } from "next/font/google";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { routing } from "@/i18n/routing";
import { getSalles, getSiteInfo } from "@/lib/api";
import { SITE_URL, healthClubJsonLd, jsonLdString, pageMetadata } from "@/lib/seo";
import type { Locale } from "@/lib/types";
import "../globals.css";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  // "block" : les grands titres attendent leur police au lieu de changer de taille en cours de
  // chargement (ce qui décalait le tapis 3D sous le texte sur mobile).
  display: "block",
});
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

/** Espaces de messages nécessaires aux composants client (le reste n'est pas envoyé au navigateur). */
const CLIENT_NAMESPACES = ["Nav", "LiveCrowd", "Quiz", "WhatsApp", "Forms"] as const;

type Props = { children: ReactNode; params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: "#0B0B0B",
  colorScheme: "dark light",
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale: locale as Locale, namespace: "Metadata" });
  const base = pageMetadata({
    locale: locale as Locale,
    path: "",
    title: t("defaultTitle"),
    description: t("defaultDescription"),
    siteName: t("siteName"),
  });
  return {
    ...base,
    metadataBase: new URL(SITE_URL),
    title: { default: t("defaultTitle"), template: `%s · ${t("siteName")}` },
    applicationName: t("siteName"),
    formatDetection: { telephone: false },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const [messages, t, salles] = await Promise.all([
    getMessages(),
    getTranslations("Common"),
    getSalles(),
  ]);
  const clientMessages = Object.fromEntries(CLIENT_NAMESPACES.map((ns) => [ns, messages[ns]]));

  return (
    <html lang={locale} className={`${anton.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        {/* Applique le thème choisi avant le premier rendu (évite le flash sombre/clair). */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(localStorage.getItem('theme')==='light')document.documentElement.dataset.theme='light'}catch(e){}",
          }}
        />
      </head>
      <body>
        <a href="#contenu" className="skip-link">
          {t("skipToContent")}
        </a>
        <NextIntlClientProvider messages={clientMessages}>
          <Header />
          <main id="contenu" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer />
          <WhatsAppButton />
        </NextIntlClientProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: jsonLdString(healthClubJsonLd(salles, getSiteInfo(), locale)),
          }}
        />
      </body>
    </html>
  );
}
