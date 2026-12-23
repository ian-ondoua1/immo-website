import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/Container";
import { IconFacebook, IconYoutube } from "@/components/ui/Icons";
import { getSalles, getSiteInfo } from "@/lib/api";
import { telHref } from "@/lib/whatsapp";
import type { Locale } from "@/lib/types";
import { Logo } from "./Logo";

export async function Footer() {
  const locale = (await getLocale()) as Locale;
  const [t, tNav, tCommon, salles] = await Promise.all([
    getTranslations("Footer"),
    getTranslations("Nav"),
    getTranslations("Common"),
    getSalles(),
  ]);
  const site = getSiteInfo();
  const main = salles[0];

  const links = [
    { href: "/forfaits", label: tNav("forfaits") },
    { href: "/bien-etre", label: tNav("bienEtre") },
    { href: "/planning", label: tNav("planning") },
    { href: "/salles", label: tNav("salles") },
    { href: "/appartements", label: t("apartments") },
    { href: "/contact", label: tNav("contact") },
    { href: "/mentions-legales", label: t("legal") },
  ] as const;

  const socials = [
    { network: "Facebook", url: site.reseaux.facebook, Icon: IconFacebook },
    { network: "YouTube", url: site.reseaux.youtube, Icon: IconYoutube },
  ];

  return (
    <footer className="border-line bg-ink text-muted-2 border-t pt-16 pb-28 md:pb-16">
      <Container className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_0.8fr]">
        <div>
          <Logo label={tNav("home")} className="text-white" />
          <p className="mt-6 max-w-sm">{t("tagline")}</p>
        </div>

        {main && (
          <div>
            <h2 className="eyebrow">{t("contactTitle")}</h2>
            <ul className="mt-5 space-y-3 text-[15px]">
              <li className="flex gap-3">
                <MapPin aria-hidden="true" className="text-brand-red-light mt-1 size-4 shrink-0" />
                <span>
                  {main.adresse[locale]}, {main.ville}, {tCommon("country")}
                </span>
              </li>
              {main.telephones.map((phone) => (
                <li key={phone} className="flex gap-3">
                  <Phone aria-hidden="true" className="text-brand-red-light mt-1 size-4 shrink-0" />
                  <a href={telHref(phone)} className="hover:text-white">
                    {phone}
                  </a>
                </li>
              ))}
              <li className="flex gap-3">
                <Mail aria-hidden="true" className="text-brand-red-light mt-1 size-4 shrink-0" />
                {site.email ? (
                  <a href={`mailto:${site.email}`} className="hover:text-white">
                    {site.email}
                  </a>
                ) : (
                  <span>
                    {tCommon("email")} : {t("emailPending")}
                  </span>
                )}
              </li>
              {main.horaires.map((h) => (
                <li key={h.heures} className="flex gap-3">
                  <Clock aria-hidden="true" className="text-brand-red-light mt-1 size-4 shrink-0" />
                  <span>
                    {h.jours[locale]} · {h.heures}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <nav aria-labelledby="footer-links">
          <h2 id="footer-links" className="eyebrow">
            {t("linksTitle")}
          </h2>
          <ul className="mt-5 space-y-2 text-[15px]">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-block py-1 hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="eyebrow">{t("followTitle")}</h2>
          <ul className="mt-5 flex gap-3">
            {socials.map(({ network, url, Icon }) => (
              <li key={network}>
                {url ? (
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={network}
                    className="border-line-strong grid size-11 place-items-center border text-white hover:border-white"
                  >
                    <Icon className="size-5" />
                  </a>
                ) : (
                  <span
                    aria-disabled="true"
                    title={t("socialPending", { network })}
                    className="border-line text-muted grid size-11 place-items-center border opacity-60"
                  >
                    <Icon className="size-5" />
                    <span className="sr-only">{t("socialPending", { network })}</span>
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <Container className="border-line text-muted mt-14 border-t pt-6 text-sm">
        <p>{t("rights", { year: new Date().getFullYear() })}</p>
      </Container>
    </footer>
  );
}
