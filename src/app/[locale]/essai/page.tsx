import { Clock } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { TrialForm } from "@/components/forms/TrialForm";
import { ButtonLink } from "@/components/ui/Button";
import { IconWhatsApp } from "@/components/ui/Icons";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { red } from "@/components/ui/SectionTitle";
import { getSalles } from "@/lib/api";
import { resolveLocale, type LocaleParams } from "@/lib/locale";
import { metadataFor } from "@/lib/metadata";
import { localNow } from "@/lib/time";
import { whatsappUrl } from "@/lib/whatsapp";

// La date minimale du formulaire (aujourd'hui) est recalculée toutes les heures.
export const revalidate = 3600;

export const generateMetadata = ({ params }: { params: LocaleParams }) =>
  metadataFor(params, "essai", "/essai");

export default async function EssaiPage({ params }: { params: LocaleParams }) {
  const locale = await resolveLocale(params);
  const [t, tc, tw, salles] = await Promise.all([
    getTranslations("PageEssai"),
    getTranslations("Common"),
    getTranslations("WhatsApp"),
    getSalles(),
  ]);
  const main = salles[0];

  return (
    <>
      <PageHeader eyebrow={t("eyebrow")} title={t.rich("title", { red })} intro={t("intro")} />
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
          <TrialForm
            salles={salles.map((s) => ({ slug: s.slug, nom: s.nom }))}
            minDate={localNow().dateKey}
          />

          <aside className="border-line-strong h-fit space-y-6 border p-8">
            <h2 className="h3">{t("asideTitle")}</h2>
            <p className="text-muted-2">{t("asideText")}</p>
            <ButtonLink href={whatsappUrl(tw("defaultMessage"))} external className="w-full">
              <IconWhatsApp className="size-5" />
              {tc("writeWhatsapp")}
            </ButtonLink>
            {main && (
              <div className="border-line-2 border-t pt-6">
                <p className="eyebrow">{tc("hours")}</p>
                <ul className="text-muted-2 mt-3 space-y-2">
                  {main.horaires.map((h) => (
                    <li key={h.heures} className="flex gap-3">
                      <Clock
                        aria-hidden="true"
                        className="text-brand-red-light mt-1 size-4 shrink-0"
                      />
                      {h.jours[locale]} · {h.heures}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </Section>
    </>
  );
}
