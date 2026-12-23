import { getTranslations } from "next-intl/server";
import { AppPromo } from "@/components/home/AppPromo";
import { DayTimeline } from "@/components/home/DayTimeline";
import { GymCards } from "@/components/home/GymCards";
import { Hero } from "@/components/home/Hero";
import { Marquee } from "@/components/home/Marquee";
import { PlanCards } from "@/components/home/PlanCards";
import { PlanQuiz } from "@/components/home/PlanQuiz";
import { TodayClasses } from "@/components/home/TodayClasses";
import { Link } from "@/i18n/navigation";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionTitle, red } from "@/components/ui/SectionTitle";
import { getPlans, getSalles } from "@/lib/api";
import { resolveLocale, type LocaleParams } from "@/lib/locale";

// Les cours du jour et l'affluence dépendent de l'heure : page régénérée toutes les 5 minutes.
export const revalidate = 300;

export default async function HomePage({ params }: { params: LocaleParams }) {
  const lang = await resolveLocale(params);

  const [salles, plans, tQuiz, tPlans, tGyms] = await Promise.all([
    getSalles(),
    getPlans(),
    getTranslations("Quiz"),
    getTranslations("Plans"),
    getTranslations("Gyms"),
  ]);
  const main = salles[0];

  return (
    <>
      {main && <Hero salle={main} />}
      <Marquee />
      <DayTimeline />

      <Section tone="white" labelledBy="quiz-title">
        <Reveal>
          <SectionTitle
            id="quiz-title"
            tone="white"
            eyebrow={tQuiz("eyebrow")}
            title={tQuiz.rich("title", { red })}
          />
          <PlanQuiz plans={plans.map((p) => ({ id: p.id, nom: p.nom[lang] }))} />
        </Reveal>
      </Section>

      <Section id="forfaits" labelledBy="forfaits-title">
        <Reveal>
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionTitle
              id="forfaits-title"
              eyebrow={tPlans("eyebrow")}
              title={tPlans.rich("title", { red })}
              intro={tPlans("text")}
            />
            <Link
              href="/forfaits"
              className="decoration-brand-red hover:text-brand-red-light shrink-0 font-bold underline decoration-2 underline-offset-8"
            >
              {tPlans("seeAll")}
            </Link>
          </div>
          <PlanCards plans={plans} />
        </Reveal>
      </Section>

      {main && <TodayClasses salle={main} />}

      <Section id="salles" labelledBy="salles-title">
        <Reveal>
          <SectionTitle
            id="salles-title"
            eyebrow={tGyms("eyebrow")}
            title={tGyms.rich("title", { red })}
            intro={tGyms("text")}
            className="mb-12"
          />
          <GymCards salles={salles} />
        </Reveal>
      </Section>

      <AppPromo />
    </>
  );
}
