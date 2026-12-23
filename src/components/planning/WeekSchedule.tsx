import { getLocale, getTranslations } from "next-intl/server";
import { cn } from "@/lib/cn";
import type { Cours, JourSemaine, Locale, Salle } from "@/lib/types";
import { whatsappUrl } from "@/lib/whatsapp";

const DAYS: JourSemaine[] = [1, 2, 3, 4, 5, 6, 7];

/** Planning de la semaine : une colonne par jour (pile sur mobile). */
export async function WeekSchedule({
  classes,
  salles,
  todayJour,
  headingAs: Heading = "h3",
}: {
  classes: Cours[];
  salles: Salle[];
  todayJour: JourSemaine;
  headingAs?: "h2" | "h3";
}) {
  const locale = (await getLocale()) as Locale;
  const [t, tDays, tToday, tc, tw] = await Promise.all([
    getTranslations("PagePlanning"),
    getTranslations("Days"),
    getTranslations("Today"),
    getTranslations("Common"),
    getTranslations("WhatsApp"),
  ]);
  const salleNom = (slug: string) => salles.find((s) => s.slug === slug)?.nom ?? slug;
  const showSalle = new Set(classes.map((c) => c.salle)).size > 1;

  return (
    <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
      {DAYS.map((day) => {
        const list = classes.filter((c) => c.jour === day);
        const isToday = day === todayJour;
        return (
          <li
            key={day}
            aria-current={isToday ? "date" : undefined}
            className={cn("bg-ink border", isToday ? "border-brand-red" : "border-line-strong")}
          >
            <Heading className="border-line-2 font-display flex flex-wrap items-center justify-between gap-x-2 gap-y-1 border-b px-4 py-3 text-xl tracking-[0.5px] uppercase">
              {tDays(`${day}`)}
              {isToday && (
                <span className="text-brand-red-light font-sans text-[11px] font-bold tracking-[2px]">
                  {t("today")}
                </span>
              )}
            </Heading>
            {list.length === 0 ? (
              <p className="text-muted px-4 py-5 text-[15px]">{t("noClass")}</p>
            ) : (
              <ul>
                {list.map((c) => {
                  const restantes = Math.max(0, c.places - c.inscrits);
                  const nom = c.nom[locale];
                  return (
                    <li key={c.id} className="border-line-2 border-b px-4 py-4 last:border-b-0">
                      <p className="font-display text-brand-red text-2xl leading-none">
                        <time>{c.debut}</time>
                      </p>
                      <p className="mt-2 leading-snug font-bold">{nom}</p>
                      <p className="text-muted mt-1 text-sm">
                        {tToday("coach", { coach: c.coach })}
                        {showSalle && <> · {salleNom(c.salle)}</>}
                      </p>
                      <p className="text-muted-2 mt-1 text-sm">
                        {tc("duration", { min: c.dureeMin })} ·{" "}
                        {tToday("spots", { count: restantes })}
                      </p>
                      {restantes > 0 && (
                        <a
                          href={whatsappUrl(
                            tw("weekClassMessage", {
                              course: nom,
                              day: tDays(`${day}`),
                              time: c.debut,
                              salle: salleNom(c.salle),
                            }),
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-brand-red-light mt-2 inline-flex min-h-11 items-center text-sm font-bold underline underline-offset-4 hover:text-white"
                        >
                          {tToday("book")}
                          <span className="sr-only">
                            {" "}
                            : {nom}, {tDays(`${day}`)} {c.debut}
                          </span>
                        </a>
                      )}
                    </li>
                  );
                })}
              </ul>
            )}
          </li>
        );
      })}
    </ol>
  );
}
