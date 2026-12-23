import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { ContactForm } from "@/components/forms/ContactForm";
import { ButtonLink } from "@/components/ui/Button";
import { IconWhatsApp } from "@/components/ui/Icons";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { red } from "@/components/ui/SectionTitle";
import { getSalles, getSiteInfo } from "@/lib/api";
import { TO_COMPLETE } from "@/lib/constants";
import { resolveLocale, type LocaleParams } from "@/lib/locale";
import { metadataFor } from "@/lib/metadata";
import { telHref, whatsappUrl } from "@/lib/whatsapp";

export const generateMetadata = ({ params }: { params: LocaleParams }) =>
  metadataFor(params, "contact", "/contact");

export default async function ContactPage({ params }: { params: LocaleParams }) {
  const locale = await resolveLocale(params);
  const [t, tc, tw, salles] = await Promise.all([
    getTranslations("PageContact"),
    getTranslations("Common"),
    getTranslations("WhatsApp"),
    getSalles(),
  ]);
  const site = getSiteInfo();

  return (
    <>
      <PageHeader eyebrow={t("eyebrow")} title={t.rich("title", { red })} intro={t("intro")} />
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <div className="space-y-8">
            <div className="on-red bg-brand-red p-8">
              <h2 className="h3">{t("whatsappTitle")}</h2>
              <p className="mt-3">{t("whatsappText")}</p>
              <ButtonLink
                href={whatsappUrl(tw("defaultMessage"))}
                external
                variant="light"
                className="mt-6 w-full"
              >
                <IconWhatsApp className="size-5" />
                {tc("writeWhatsapp")}
              </ButtonLink>
            </div>

            {salles.map((s) => (
              <div key={s.slug} className="border-line-strong border p-8">
                <h2 className="h3">Complexe Immofitness Club {s.nom}</h2>
                <ul className="text-muted-2 mt-6 space-y-4">
                  <li className="flex gap-3">
                    <MapPin
                      aria-hidden="true"
                      className="text-brand-red-light mt-1 size-5 shrink-0"
                    />
                    {s.adresse[locale]}, {s.ville}, {tc("country")}
                  </li>
                  {s.telephones.map((phone) => (
                    <li key={phone} className="flex gap-3">
                      <Phone
                        aria-hidden="true"
                        className="text-brand-red-light mt-1 size-5 shrink-0"
                      />
                      <a
                        href={telHref(phone)}
                        className="hover:text-brand-red-light font-semibold text-white"
                      >
                        {phone}
                      </a>
                    </li>
                  ))}
                  {s.horaires.map((h) => (
                    <li key={h.heures} className="flex gap-3">
                      <Clock
                        aria-hidden="true"
                        className="text-brand-red-light mt-1 size-5 shrink-0"
                      />
                      {h.jours[locale]} · {h.heures}
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <p className="text-muted-2 flex gap-3">
              <Mail aria-hidden="true" className="text-brand-red-light mt-1 size-5 shrink-0" />
              {site.email ? (
                <a href={`mailto:${site.email}`} className="hover:text-white">
                  {site.email}
                </a>
              ) : (
                <span>
                  {tc("email")} : {TO_COMPLETE}
                </span>
              )}
            </p>
          </div>

          <div>
            <h2 className="h3 mb-8">{t("formTitle")}</h2>
            <ContactForm />
          </div>
        </div>
      </Section>
    </>
  );
}
