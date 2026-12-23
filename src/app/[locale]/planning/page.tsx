import type { ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import { WeekSchedule } from "@/components/planning/WeekSchedule";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { red } from "@/components/ui/SectionTitle";
import { Link } from "@/i18n/navigation";
import { getClasses, getSalles } from "@/lib/api";
import { cn } from "@/lib/cn";
import { resolveLocale, type LocaleParams } from "@/lib/locale";
import { metadataFor } from "@/lib/metadata";
import { localNow } from "@/lib/time";

type Search = Promise<Record<string, string | string[] | undefined>>;

export const generateMetadata = ({ params }: { params: LocaleParams }) =>
  metadataFor(params, "planning", "/planning");

function Chip({
  query,
  active,
  children,
}: {
  query: Record<string, string>;
  active: boolean;
  children: ReactNode;
}) {
  return (
    <Link
      href={{ pathname: "/planning", query }}
      scroll={false}
      aria-current={active ? "true" : undefined}
      className={cn(
        "inline-flex min-h-11 items-center border px-4 text-[15px] font-semibold transition-colors",
        active
          ? "border-brand-red bg-brand-red text-white"
          : "border-line-strong text-muted-2 hover:border-white hover:text-white",
      )}
    >
      {children}
    </Link>
  );
}

const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

/** Filtres par salle et par type de cours : simples liens (aucun JavaScript côté client). */
export default async function PlanningPage({
  params,
  searchParams,
}: {
  params: LocaleParams;
  searchParams: Search;
}) {
  const locale = await resolveLocale(params);
  const sp = await searchParams;
  const [t, salles, all] = await Promise.all([
    getTranslations("PagePlanning"),
    getSalles(),
    getClasses(),
  ]);

  const salle = salles.find((s) => s.slug === first(sp.salle))?.slug;
  const inSalle = all.filter((c) => !salle || c.salle === salle);
  const types = [...new Map(inSalle.map((c) => [c.type, c.nom[locale]])).entries()];
  const type = types.find(([id]) => id === first(sp.type))?.[0];
  const classes = inSalle.filter((c) => !type || c.type === type);

  const query = (over: { salle?: string; type?: string }) => {
    const q = { salle, type, ...over };
    return Object.fromEntries(Object.entries(q).filter(([, v]) => !!v)) as Record<string, string>;
  };

  return (
    <>
      <PageHeader eyebrow={t("eyebrow")} title={t.rich("title", { red })} intro={t("intro")} />

      <Section>
        <div className="space-y-6">
          <div
            role="group"
            aria-labelledby="filtre-salle"
            className="flex flex-wrap items-center gap-3"
          >
            <span id="filtre-salle" className="eyebrow mr-2 w-full sm:w-auto">
              {t("filterSalle")}
            </span>
            <Chip query={query({ salle: undefined, type: undefined })} active={!salle}>
              {t("allSalles")}
            </Chip>
            {salles.map((s) => (
              <Chip
                key={s.slug}
                query={query({ salle: s.slug, type: undefined })}
                active={salle === s.slug}
              >
                {s.nom}
              </Chip>
            ))}
          </div>
          <div
            role="group"
            aria-labelledby="filtre-type"
            className="flex flex-wrap items-center gap-3"
          >
            <span id="filtre-type" className="eyebrow mr-2 w-full sm:w-auto">
              {t("filterType")}
            </span>
            <Chip query={query({ type: undefined })} active={!type}>
              {t("all")}
            </Chip>
            {types.map(([id, nom]) => (
              <Chip key={id} query={query({ type: id })} active={type === id}>
                {nom}
              </Chip>
            ))}
          </div>
        </div>

        <div className="mt-12">
          {classes.length === 0 ? (
            <p className="text-muted-2 text-lg">{t("empty")}</p>
          ) : (
            <WeekSchedule
              classes={classes}
              salles={salles}
              todayJour={localNow().jour}
              headingAs="h2"
            />
          )}
        </div>
        <p className="text-muted mt-8 text-[15px]">{t("mockNotice")}</p>
      </Section>
    </>
  );
}
