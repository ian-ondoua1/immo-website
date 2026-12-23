import { getTranslations } from "next-intl/server";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { red } from "@/components/ui/SectionTitle";
import { getSalles, getSiteInfo } from "@/lib/api";
import { resolveLocale, type LocaleParams } from "@/lib/locale";
import { metadataFor } from "@/lib/metadata";

export const generateMetadata = ({ params }: { params: LocaleParams }) =>
  metadataFor(params, "mentionsLegales", "/mentions-legales");

/** [À COMPLÉTER] : textes juridiques définitifs à fournir par le client. */
export default async function MentionsLegalesPage({ params }: { params: LocaleParams }) {
  const locale = await resolveLocale(params);
  const [t, tc, salles] = await Promise.all([
    getTranslations("PageLegal"),
    getTranslations("Common"),
    getSalles(),
  ]);
  const site = getSiteInfo();
  const main = salles[0];

  const rows: Array<[string, string]> = [
    [t("editorName"), site.raisonSociale],
    [t("editorRegistration"), t("pending")],
    [
      tc("address"),
      main ? `${main.adresse[locale]}, ${main.ville}, ${tc("country")}` : t("pending"),
    ],
    [tc("phone"), main?.telephones.join(" · ") ?? t("pending")],
    [tc("email"), site.email ?? t("pending")],
    [t("director"), t("pending")],
  ];

  return (
    <>
      <PageHeader eyebrow={t("eyebrow")} title={t.rich("title", { red })} />
      <Section>
        <div className="max-w-3xl space-y-14">
          <section>
            <h2 className="h3">{t("editorTitle")}</h2>
            <dl className="divide-line-2 border-line-2 mt-6 divide-y border-y">
              {rows.map(([label, value]) => (
                <div key={label} className="grid gap-1 py-4 sm:grid-cols-[220px_1fr]">
                  <dt className="font-semibold">{label}</dt>
                  <dd className="text-muted-2">{value}</dd>
                </div>
              ))}
            </dl>
          </section>
          <section>
            <h2 className="h3">{t("hostingTitle")}</h2>
            <p className="text-muted-2 mt-4">{t("hostingText")}</p>
          </section>
          <section>
            <h2 className="h3">{t("dataTitle")}</h2>
            <p className="text-muted-2 mt-4">{t("dataText")}</p>
          </section>
          <section>
            <h2 className="h3">{t("ipTitle")}</h2>
            <p className="text-muted-2 mt-4">{t("ipText")}</p>
          </section>
        </div>
      </Section>
    </>
  );
}
