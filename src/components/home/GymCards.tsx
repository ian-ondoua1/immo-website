import { Building2, Clock, MapPin, Navigation, Phone } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { GymPhotoCarousel } from "@/components/home/GymPhotoCarousel";
import { ButtonLink } from "@/components/ui/Button";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import type { Locale, Salle } from "@/lib/types";
import { telHref } from "@/lib/whatsapp";

export async function GymCards({
  salles,
  headingAs: Heading = "h3",
}: {
  salles: Salle[];
  headingAs?: "h2" | "h3";
}) {
  const locale = (await getLocale()) as Locale;
  const [t, tc] = await Promise.all([getTranslations("Gyms"), getTranslations("Common")]);
  // Une seule salle : carte large (photo | infos). Plusieurs : grille.
  const wide = salles.length === 1;

  return (
    <ul className={cn("grid gap-6", !wide && "md:grid-cols-2 lg:grid-cols-3")}>
      {salles.map((s) => (
        <li
          key={s.slug}
          className={cn(
            "border-line-strong bg-ink flex flex-col border",
            wide && "lg:grid lg:grid-cols-2",
          )}
        >
          <div
            className={cn(
              "relative aspect-[16/10] bg-[#101010]",
              wide && "lg:aspect-auto lg:min-h-[380px]",
            )}
          >
            {s.photos[0] ? (
              <GymPhotoCarousel
                photos={s.photos}
                alt={s.nom}
                sizes={
                  wide ? "(min-width: 1024px) 720px, 100vw" : "(min-width: 1024px) 450px, 100vw"
                }
                labels={{
                  prev: t("photoPrev"),
                  next: t("photoNext"),
                  goTo: t.raw("photoGoTo"),
                  open: t.raw("photoOpen"),
                  close: t("photoClose"),
                }}
              />
            ) : (
              <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(circle_at_50%_55%,rgba(225,6,0,.3),transparent_60%)]">
                <div className="text-muted flex flex-col items-center gap-3">
                  <Building2 aria-hidden="true" className="size-14 text-white" strokeWidth={1.25} />
                  <span className="text-sm">{tc("photoPending")}</span>
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-1 flex-col p-8 md:p-9">
            <Heading className="h3">
              <Link href={`/salles/${s.slug}`} className="hover:text-brand-red-light">
                Complexe Immofitness Club {s.nom}
              </Link>
            </Heading>
            <ul className="text-muted-2 mt-6 space-y-4">
              <li className="flex gap-3">
                <MapPin aria-hidden="true" className="text-brand-red-light mt-1 size-5 shrink-0" />
                <span>
                  <span className="sr-only">{tc("address")} : </span>
                  {s.adresse[locale]}, {s.ville}
                </span>
              </li>
              <li className="flex gap-3">
                <Clock aria-hidden="true" className="text-brand-red-light mt-1 size-5 shrink-0" />
                <span>
                  <span className="sr-only">{tc("hours")} : </span>
                  {s.horaires.map((h) => (
                    <span key={h.heures} className="block">
                      {h.jours[locale]} · {h.heures}
                    </span>
                  ))}
                </span>
              </li>
            </ul>
            <div className="xs:flex-row xs:flex-wrap mt-auto flex flex-col gap-3 pt-8">
              <ButtonLink href={s.googleMapsUrl} external>
                <Navigation aria-hidden="true" className="size-5" />
                {tc("directions")}
              </ButtonLink>
              {s.telephones[0] && (
                <ButtonLink
                  href={telHref(s.telephones[0])}
                  variant="secondary"
                  aria-label={tc("callNumber", { phone: s.telephones[0] })}
                >
                  <Phone aria-hidden="true" className="size-5" />
                  {s.telephones[0]}
                </ButtonLink>
              )}
            </div>
            <Link
              href={`/salles/${s.slug}`}
              className="decoration-brand-red hover:text-brand-red-light mt-6 self-start font-bold underline decoration-2 underline-offset-8"
            >
              {t("details")}
            </Link>
          </div>
        </li>
      ))}
    </ul>
  );
}
