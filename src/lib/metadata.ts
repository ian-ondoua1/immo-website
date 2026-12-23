import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import type { LocaleParams } from "./locale";
import { pageMetadata } from "./seo";
import type { Locale } from "./types";

type PageKey =
  | "forfaits"
  | "bienEtre"
  | "planning"
  | "salles"
  | "essai"
  | "appartements"
  | "contact"
  | "mentionsLegales";

/** Métadonnées d'une page secondaire à partir de Metadata.pages.<key> dans les messages. */
export async function metadataFor(
  params: LocaleParams,
  key: PageKey,
  path: string,
): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "Metadata" });
  return pageMetadata({
    locale,
    path,
    title: t(`pages.${key}.title`),
    description: t(`pages.${key}.description`),
    siteName: t("siteName"),
  });
}
