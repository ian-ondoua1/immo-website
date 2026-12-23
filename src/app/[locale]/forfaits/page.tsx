import { Plus } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { PlanCards } from "@/components/home/PlanCards";
import { PlanQuiz } from "@/components/home/PlanQuiz";
import { ButtonLink } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { SectionTitle, red } from "@/components/ui/SectionTitle";
import { Link } from "@/i18n/navigation";
import { getPlans } from "@/lib/api";
import { TO_COMPLETE } from "@/lib/constants";
import { resolveLocale, type LocaleParams } from "@/lib/locale";
import { metadataFor } from "@/lib/metadata";

const FAQ = ["moyens", "momo", "mensuel", "essai"] as const;

export const generateMetadata = ({ params }: { params: LocaleParams }) =>
  metadataFor(params, "forfaits", "/forfaits");

export default async function ForfaitsPage({ params }: { params: LocaleParams }) {
  const locale = await resolveLocale(params);
  const [t, tQuiz, tc, plans] = await Promise.all([
    getTranslations("PageForfaits"),
    getTranslations("Quiz"),
    getTranslations("Common"),
    getPlans(),
  ]);

  return (
    <>
      <PageHeader eyebrow={t("eyebrow")} title={t.rich("title", { red })} intro={t("intro")} />

      <Section>
        <PlanCards plans={plans} headingAs="h2" />

        <div className="border-line-strong mt-16 border p-8 md:p-9">
          <h2 className="h3">{t("otherTitle")}</h2>
          <dl className="divide-line-2 mt-6 divide-y">
            <div className="flex flex-wrap items-baseline justify-between gap-4 py-4">
              <dt className="font-semibold">{t("singleSession")}</dt>
              <dd className="font-display text-2xl tracking-[0.5px]">
                {TO_COMPLETE}{" "}
                <span className="text-muted font-sans text-[15px]">{tc("currency")}</span>
              </dd>
            </div>
            <div className="flex flex-wrap items-baseline justify-between gap-4 py-4">
              <dt className="font-semibold">{t("wellness")}</dt>
              <dd>
                <Link
                  href="/bien-etre"
                  className="decoration-brand-red hover:text-brand-red-light font-bold underline decoration-2 underline-offset-8"
                >
                  {t("seeWellness")}
                </Link>
              </dd>
            </div>
          </dl>
        </div>
      </Section>

      <Section tone="white" labelledBy="quiz-title">
        <SectionTitle
          id="quiz-title"
          tone="white"
          eyebrow={tQuiz("eyebrow")}
          title={tQuiz.rich("title", { red })}
        />
        <PlanQuiz plans={plans.map((p) => ({ id: p.id, nom: p.nom[locale] }))} />
      </Section>

      <Section tone="ink-2" labelledBy="faq-title">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <SectionTitle
            id="faq-title"
            eyebrow={t("faqEyebrow")}
            title={t.rich("faqTitle", { red })}
          />
          <div className="border-line-strong border-t">
            {FAQ.map((key) => (
              <details key={key} className="group border-line-strong border-b">
                <summary className="flex min-h-11 items-center justify-between gap-6 py-6 text-lg font-bold">
                  {t(`faq.${key}.q`)}
                  <Plus
                    aria-hidden="true"
                    className="text-brand-red-light size-6 shrink-0 transition-transform group-open:rotate-45"
                  />
                </summary>
                <p className="text-muted-2 pb-6">{t(`faq.${key}.a`)}</p>
              </details>
            ))}
          </div>
        </div>
      </Section>

      <Section tone="red" labelledBy="cta-title">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <h2 id="cta-title" className="h2">
              {t("ctaTitle")}
            </h2>
            <p className="mt-4 text-lg">{t("ctaText")}</p>
          </div>
          <ButtonLink href="/essai" variant="light" className="shrink-0">
            {t("ctaButton")}
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
