import { getTranslations } from "next-intl/server";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import type { Salle } from "@/lib/types";
import { Treadmill3D } from "./Treadmill3D";

export async function Hero({ salle: _salle }: { salle: Salle }) {
  const t = await getTranslations("Hero");

  return (
    <section aria-labelledby="hero-title" className="bg-ink relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 h-full w-2/3 bg-[radial-gradient(ellipse_at_80%_50%,rgba(225,6,0,.16),transparent_60%)]"
      />
      <Container className="relative grid items-center gap-8 pt-14 pb-16 lg:grid-cols-2 lg:gap-6 lg:py-10">
        <div>
          <p className="eyebrow">{t("eyebrow")}</p>
          <h1 id="hero-title" className="h1 mt-6">
            {t.rich("title", {
              red: (chunks) => <span className="text-brand-red whitespace-nowrap">{chunks}</span>,
            })}
          </h1>
          <p className="text-muted-2 mt-6 max-w-xl text-lg">{t("text")}</p>
          <div className="xs:flex-row xs:flex-wrap mt-10 flex flex-col gap-4">
            <ButtonLink href="/essai">{t("ctaTrial")}</ButtonLink>
            <ButtonLink href="#forfaits" variant="secondary">
              {t("ctaPlans")}
            </ButtonLink>
          </div>
        </div>

        <div className="relative">
          <Treadmill3D label={t("treadmillLabel")} />
          {/* Placés dans les zones vides de la photo : la console est en haut à gauche, l'arrière du tapis en bas à droite. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-2 right-0 text-right lg:top-auto lg:right-auto lg:bottom-4 lg:left-0 lg:text-left"
          >
            <p className="font-display text-4xl leading-none lg:text-5xl">{t("speed")}</p>
            <p className="eyebrow mt-2">{t("zone")}</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
