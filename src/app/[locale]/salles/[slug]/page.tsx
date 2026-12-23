import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Building2, Clock, MapPin, Navigation, Phone, UserRound } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { GymGallery } from "@/components/home/GymGallery";
import { WeekSchedule } from "@/components/planning/WeekSchedule";
import { ButtonLink } from "@/components/ui/Button";
import { IconWhatsApp } from "@/components/ui/Icons";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { getClasses, getSalle, getSalles } from "@/lib/api";
import { resolveLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/seo";
import { localNow } from "@/lib/time";
import type { Locale, Salle } from "@/lib/types";
import { telHref, whatsappUrl } from "@/lib/whatsapp";

type Params = Promise<{ locale: string; slug: string }>;

// Le jour courant est mis en évidence dans le planning.
export const revalidate = 3600;

export async function generateStaticParams() {
  const salles = await getSalles();
  return salles.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, slug } = await params;
  const salle = await getSalle(slug);
  if (!salle) return {};
  const t = await getTranslations({ locale: locale as Locale, namespace: "Metadata" });
  return pageMetadata({
    locale: locale as Locale,
    path: `/salles/${slug}`,
    title: t("pages.salle.title", { nom: salle.nom }),
    description: t("pages.salle.description", { nom: salle.nom }),
    siteName: t("siteName"),
  });
}

function mapEmbedUrl(salle: Salle) {
  const q = salle.geo
    ? `${salle.geo.lat},${salle.geo.lng}`
    : `Complexe Immofitness Club, ${salle.quartier}, ${salle.ville}`;
  return `https://maps.google.com/maps?q=${encodeURIComponent(q)}&z=16&output=embed`;
}

export default async function SallePage({ params }: { params: Params }) {
  const locale = await resolveLocale(params);
  const { slug } = await params;
  const salle = await getSalle(slug);
  if (!salle) notFound();

  const [t, tc, ts, tw, tg, classes] = await Promise.all([
    getTranslations("PageSalle"),
    getTranslations("Common"),
    getTranslations("Services"),
    getTranslations("WhatsApp"),
    getTranslations("Gyms"),
    getClasses(salle.slug),
  ]);

  return (
    <>
      <PageHeader
        eyebrow={t("eyebrow", { ville: salle.ville.toUpperCase() })}
        title={
          <>
            Complexe Immofitness Club <span className="text-brand-red">{salle.nom}</span>
          </>
        }
        intro={`${salle.adresse[locale]}, ${salle.ville}, ${tc("country")}`}
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          {/* Photos */}
          {salle.photos.length > 0 ? (
            <GymGallery
              photos={salle.photos}
              alt={salle.nom}
              label={t("galleryLabel")}
              labels={{
                prev: tg("photoPrev"),
                next: tg("photoNext"),
                close: tg("photoClose"),
                open: tg.raw("photoOpen"),
              }}
            />
          ) : (
            <div aria-label={t("galleryLabel")} role="group" className="grid grid-cols-2 gap-4">
              {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className={`border-line-2 grid place-items-center border bg-[#101010] ${i === 0 ? "col-span-2 aspect-[16/9]" : "aspect-square"}`}
                  >
                    <div className="text-muted flex flex-col items-center gap-2">
                      <Building2
                        aria-hidden="true"
                        className="size-10 text-white"
                        strokeWidth={1.25}
                      />
                      <span className="text-sm">{tc("photoPending")}</span>
                    </div>
                  </div>
              ))}
            </div>
          )}

          {/* Infos pratiques */}
          <div className="border-line-strong border p-8 md:p-9">
            <h2 className="h3">{t("infoTitle")}</h2>
            <ul className="text-muted-2 mt-6 space-y-5">
              <li className="flex gap-3">
                <MapPin aria-hidden="true" className="text-brand-red-light mt-1 size-5 shrink-0" />
                <span>
                  <span className="sr-only">{tc("address")} : </span>
                  {salle.adresse[locale]}, {salle.ville}
                </span>
              </li>
              <li className="flex gap-3">
                <Clock aria-hidden="true" className="text-brand-red-light mt-1 size-5 shrink-0" />
                <span>
                  <span className="sr-only">{tc("hours")} : </span>
                  {salle.horaires.map((h) => (
                    <span key={h.heures} className="block">
                      {h.jours[locale]} · {h.heures}
                    </span>
                  ))}
                </span>
              </li>
              {salle.telephones.map((phone) => (
                <li key={phone} className="flex gap-3">
                  <Phone aria-hidden="true" className="text-brand-red-light mt-1 size-5 shrink-0" />
                  <a
                    href={telHref(phone)}
                    className="hover:text-white"
                    aria-label={tc("callNumber", { phone })}
                  >
                    {phone}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3">
              <ButtonLink href={salle.googleMapsUrl} external>
                <Navigation aria-hidden="true" className="size-5" />
                {tc("directions")}
              </ButtonLink>
              <ButtonLink href={whatsappUrl(tw("defaultMessage"))} external variant="secondary">
                <IconWhatsApp className="size-5" />
                {tc("writeWhatsapp")}
              </ButtonLink>
            </div>
          </div>
        </div>

        {/* Services */}
        <div className="mt-16">
          <h2 className="h3">{t("servicesTitle")}</h2>
          <ul className="mt-6 flex flex-wrap gap-3">
            {salle.services.map((s) => (
              <li key={s} className="border-line-strong border px-4 py-2.5 font-semibold">
                {ts(s)}
              </li>
            ))}
          </ul>
        </div>

        {/* Coachs */}
        <div className="mt-16">
          <h2 className="h3">{t("coachsTitle")}</h2>
          {salle.coachs.length > 0 ? (
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {salle.coachs.map((c) => (
                <li
                  key={c}
                  className="border-line-strong flex items-center gap-3 border p-4 font-semibold"
                >
                  <UserRound aria-hidden="true" className="text-brand-red-light size-6" />
                  {c}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-muted-2 mt-4">{t("coachsPending")}</p>
          )}
        </div>

        {/* Carte (chargée seulement à l'approche, pour économiser les données mobiles) */}
        <div className="mt-16">
          <h2 className="h3">{t("mapTitle")}</h2>
          <iframe
            title={t("mapFrameTitle", { nom: salle.nom })}
            src={mapEmbedUrl(salle)}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="border-line-strong mt-6 h-[360px] w-full border grayscale-[60%] lg:h-[440px]"
          />
        </div>
      </Section>

      <Section tone="ink-2" labelledBy="planning-salle">
        <h2 id="planning-salle" className="h2 mb-12">
          {t("planningTitle")}
        </h2>
        <WeekSchedule classes={classes} salles={[salle]} todayJour={localNow().jour} />
      </Section>
    </>
  );
}
