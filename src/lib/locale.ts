import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import type { Locale } from "./types";

export type LocaleParams = Promise<{ locale: string }>;

/** Lit la langue de la route, l'active pour le rendu statique et la renvoie typée. */
export async function resolveLocale(params: LocaleParams): Promise<Locale> {
  const { locale } = await params;
  const valid = hasLocale(routing.locales, locale) ? locale : routing.defaultLocale;
  setRequestLocale(valid);
  return valid;
}
