import { getLocale, getTranslations } from "next-intl/server";
import { ButtonLink, DisabledButton } from "@/components/ui/Button";
import { Link } from "@/i18n/navigation";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionTitle, red } from "@/components/ui/SectionTitle";
import { getClasses } from "@/lib/api";
import type { Locale, Salle } from "@/lib/types";
import { whatsappUrl } from "@/lib/whatsapp";

export async function TodayClasses({ salle }: { salle: Salle }) {
  const locale = (await getLocale()) as Locale;
  const [t, tc, tw, classes] = await Promise.all([
    getTranslations("Today"),
    getTranslations("Common"),
    getTranslations("WhatsApp"),
    getClasses(salle.slug, new Date()),
  ]);

  return (
    <Section tone="ink-2" labelledBy="today-title">
      <Reveal>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionTitle
            id="today-title"
            eyebrow={t("eyebrow")}
            title={t.rich("title", { red, salle: salle.nom })}
          />
          <Link
            href="/planning"
            className="decoration-brand-red hover:text-brand-red-light shrink-0 font-bold text-white underline decoration-2 underline-offset-8"
          >
            {t("seeWeek")}
          </Link>
        </div>

        {classes.length === 0 ? (
          <p className="text-muted-2 mt-12 text-lg">{t("empty")}</p>
        ) : (
          <ul className="border-line-2 mt-12 border-t">
            {classes.map((c) => {
              const restantes = Math.max(0, c.places - c.inscrits);
              const nom = c.nom[locale];
              return (
                <li
                  key={c.id}
                  className="border-line-2 grid grid-cols-[auto_1fr] items-center gap-x-6 gap-y-4 border-b py-6 md:grid-cols-[120px_1fr_200px_auto]"
                >
                  <p className="font-display text-brand-red text-[32px] leading-none">
                    <time>{c.debut}</time>
                  </p>
                  <div>
                    <p className="text-lg font-bold">{nom}</p>
                    <p className="text-muted text-[15px]">
                      {t("coach", { coach: c.coach })} · {tc("duration", { min: c.dureeMin })}
                    </p>
                  </div>
                  <p
                    className={
                      restantes === 0 ? "text-brand-red-light font-semibold" : "text-muted-2"
                    }
                  >
                    {t("spots", { count: restantes })}
                  </p>
                  <div className="col-span-2 md:col-span-1">
                    {restantes === 0 ? (
                      <DisabledButton variant="secondary" size="sm" className="w-full md:w-auto">
                        {t("full")}
                      </DisabledButton>
                    ) : (
                      <ButtonLink
                        href={whatsappUrl(
                          tw("classMessage", { course: nom, time: c.debut, salle: salle.nom }),
                        )}
                        external
                        size="sm"
                        className="w-full md:w-auto"
                      >
                        {t("book")}
                      </ButtonLink>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </Reveal>
    </Section>
  );
}
