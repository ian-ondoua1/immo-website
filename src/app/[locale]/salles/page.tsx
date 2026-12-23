import { getTranslations } from "next-intl/server";
import { GymCards } from "@/components/home/GymCards";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { red } from "@/components/ui/SectionTitle";
import { getSalles } from "@/lib/api";
import { resolveLocale, type LocaleParams } from "@/lib/locale";
import { metadataFor } from "@/lib/metadata";

export const generateMetadata = ({ params }: { params: LocaleParams }) =>
  metadataFor(params, "salles", "/salles");

export default async function SallesPage({ params }: { params: LocaleParams }) {
  await resolveLocale(params);
  const [t, salles] = await Promise.all([getTranslations("PageSalles"), getSalles()]);

  return (
    <>
      <PageHeader eyebrow={t("eyebrow")} title={t.rich("title", { red })} intro={t("intro")} />
      <Section>
        <GymCards salles={salles} headingAs="h2" />
      </Section>
    </>
  );
}
