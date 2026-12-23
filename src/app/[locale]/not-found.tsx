import { getTranslations } from "next-intl/server";
import { ButtonLink } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { red } from "@/components/ui/SectionTitle";

export default async function NotFound() {
  const [t, tc] = await Promise.all([getTranslations("NotFound"), getTranslations("Common")]);
  return (
    <PageHeader eyebrow={t("eyebrow")} title={t.rich("title", { red })} intro={t("text")}>
      <ButtonLink href="/" className="mt-10">
        {tc("backHome")}
      </ButtonLink>
    </PageHeader>
  );
}
