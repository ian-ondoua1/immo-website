import { BedDouble, Building2, CalendarDays, Check } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { ButtonLink, DisabledButton } from "@/components/ui/Button";
import { IconWhatsApp } from "@/components/ui/Icons";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { red } from "@/components/ui/SectionTitle";
import { getSiteInfo } from "@/lib/api";
import { resolveLocale, type LocaleParams } from "@/lib/locale";
import { metadataFor } from "@/lib/metadata";
import { whatsappUrl } from "@/lib/whatsapp";

const FEATURES = [
  { key: "meuble", Icon: BedDouble },
  { key: "courte", Icon: CalendarDays },
  { key: "complexe", Icon: Building2 },
] as const;

export const generateMetadata = ({ params }: { params: LocaleParams }) =>
  metadataFor(params, "appartements", "/appartements");

export default async function AppartementsPage({ params }: { params: LocaleParams }) {
  await resolveLocale(params);
  const [t, tc, tw] = await Promise.all([
    getTranslations("PageAppartements"),
    getTranslations("Common"),
    getTranslations("WhatsApp"),
  ]);
  const { reservationAppartementsUrl } = getSiteInfo();

  return (
    <>
      <PageHeader eyebrow={t("eyebrow")} title={t.rich("title", { red })} intro={t("intro")} />
      <Section>
        <div className="grid gap-12 lg:grid-cols-2">
          <div className="border-line-2 grid aspect-[4/3] place-items-center border bg-[#101010] bg-[radial-gradient(circle_at_50%_55%,rgba(225,6,0,.3),transparent_60%)]">
            <div className="text-muted flex flex-col items-center gap-3">
              <BedDouble aria-hidden="true" className="size-14 text-white" strokeWidth={1.25} />
              <span className="text-sm">{tc("photoPending")}</span>
            </div>
          </div>

          <div>
            <h2 className="h3">{t("featuresTitle")}</h2>
            <ul className="mt-6 space-y-4">
              {FEATURES.map(({ key, Icon }) => (
                <li key={key} className="flex items-center gap-4 text-lg">
                  <Icon aria-hidden="true" className="text-brand-red-light size-6 shrink-0" />
                  {t(`features.${key}`)}
                </li>
              ))}
            </ul>
            <p className="border-brand-red bg-ink-2 text-muted-2 mt-8 flex gap-3 border-l-4 p-4">
              <Check aria-hidden="true" className="text-brand-red-light mt-1 size-5 shrink-0" />
              {t("detailsPending")}
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
              {reservationAppartementsUrl ? (
                <ButtonLink href={reservationAppartementsUrl} external>
                  {t("book")}
                </ButtonLink>
              ) : (
                <DisabledButton title={t("bookPending")}>{t("bookPending")}</DisabledButton>
              )}
              <ButtonLink href={whatsappUrl(tw("apartmentMessage"))} external variant="secondary">
                <IconWhatsApp className="size-5" />
                {t("contact")}
              </ButtonLink>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
