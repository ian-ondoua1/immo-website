import { Droplets, Flame, HandHeart, Scissors, Sparkles, type LucideIcon } from "lucide-react";
import { getFormatter, getTranslations } from "next-intl/server";
import { ButtonLink } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { red } from "@/components/ui/SectionTitle";
import { getPrestations } from "@/lib/api";
import { TO_COMPLETE } from "@/lib/constants";
import { resolveLocale, type LocaleParams } from "@/lib/locale";
import { metadataFor } from "@/lib/metadata";
import type { ServiceId } from "@/lib/types";
import { whatsappUrl } from "@/lib/whatsapp";

const ICONS: Partial<Record<ServiceId, LucideIcon>> = {
  hammam: Droplets,
  sauna: Flame,
  massage: HandHeart,
  coiffure: Scissors,
  lifting: Sparkles,
};

export const generateMetadata = ({ params }: { params: LocaleParams }) =>
  metadataFor(params, "bienEtre", "/bien-etre");

export default async function BienEtrePage({ params }: { params: LocaleParams }) {
  const locale = await resolveLocale(params);
  const [t, tc, tw, format, prestations] = await Promise.all([
    getTranslations("PageBienEtre"),
    getTranslations("Common"),
    getTranslations("WhatsApp"),
    getFormatter(),
    getPrestations(),
  ]);

  return (
    <>
      <PageHeader eyebrow={t("eyebrow")} title={t.rich("title", { red })} intro={t("intro")} />

      <Section>
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {prestations.map((p) => {
            const Icon = ICONS[p.id] ?? Sparkles;
            const nom = p.nom[locale];
            return (
              <li key={p.id} className="border-line-strong bg-ink flex flex-col border p-9">
                <span className="grid size-14 place-items-center bg-[radial-gradient(circle,rgba(225,6,0,.45),transparent_70%)]">
                  <Icon aria-hidden="true" className="size-8 text-white" strokeWidth={1.5} />
                </span>
                <h2 className="h3 mt-6">{nom}</h2>
                <p className="text-muted-2 mt-3 flex-1">{p.description[locale]}</p>
                <p className="font-display mt-6 text-[32px] leading-none tracking-[0.5px]">
                  {p.prixFcfa === null ? TO_COMPLETE : format.number(p.prixFcfa)}{" "}
                  <span className="text-muted font-sans text-[15px]">
                    {tc("currency")}
                    {p.dureeMin ? ` · ${tc("duration", { min: p.dureeMin })}` : ""}
                  </span>
                </p>
                <ButtonLink
                  href={whatsappUrl(tw("serviceMessage", { service: nom }))}
                  external
                  variant="secondary"
                  className="mt-8 w-full"
                >
                  {t("book")}
                </ButtonLink>
              </li>
            );
          })}

          <li className="on-red bg-brand-red flex flex-col p-9">
            <h2 className="h3">{t("premiumTitle")}</h2>
            <p className="mt-4 flex-1 text-lg">{t("premiumText")}</p>
            <ButtonLink href="/forfaits" variant="light" className="mt-8 w-full">
              {t("premiumButton")}
            </ButtonLink>
          </li>
        </ul>
      </Section>
    </>
  );
}
