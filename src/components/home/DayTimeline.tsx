import { existsSync } from "node:fs";
import path from "node:path";
import { getTranslations } from "next-intl/server";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionTitle, red } from "@/components/ui/SectionTitle";
import { DayCarousel } from "./DayCarousel";
import { DayIllustration, type IllustrationId } from "./DayIllustrations";

const STEPS: IllustrationId[] = ["musculation", "cours", "hammam", "massage", "coiffure"];

/**
 * Photos détourées (fond transparent) dans public/. Une étape sans photo, ou dont le fichier
 * manque, garde son dessin : jamais d'image cassée.
 */
const PHOTOS: Partial<Record<IllustrationId, string>> = {
  musculation: "/images/halteres.png",
  cours: "/images/cours-collectif.png",
  hammam: "/images/hammam.png",
  massage: "/images/massage.png",
  // [À REMPLACER] aperçu de banque d'images avec filigrane « Magnific » : version sous licence à obtenir.
  coiffure: "/images/coiffure.png",
};

function photoFor(id: IllustrationId) {
  const src = PHOTOS[id];
  return src && existsSync(path.join(process.cwd(), "public", src)) ? src : undefined;
}

export async function DayTimeline() {
  const t = await getTranslations("Day");

  return (
    <Section id="journee" labelledBy="journee-title">
      <Reveal>
        <SectionTitle
          id="journee-title"
          eyebrow={t("eyebrow")}
          title={t.rich("title", { red })}
          intro={t("text")}
        />
      </Reveal>

      <DayCarousel
        labels={{
          list: t("listLabel"),
          pause: t("carousel.pause"),
          play: t("carousel.play"),
          prev: t("carousel.prev"),
          next: t("carousel.next"),
        }}
      >
        {STEPS.map((id) => (
          <li
            key={id}
            className="border-line-strong bg-ink-2 xs:w-[64%] w-[78%] max-w-[300px] shrink-0 snap-start border md:w-[40%] lg:w-[calc((100%-32px)/3)] lg:max-w-none"
          >
            <Reveal className="h-full">
              <p className="font-display text-brand-red px-6 pt-6 text-[40px] leading-none">
                <time>{t(`steps.${id}.time`)}</time>
              </p>
              <div className="mt-5">
                <DayIllustration id={id} photo={photoFor(id)} cutout />
              </div>
              <div className="p-6">
                <h3 className="h3 text-[28px] xl:text-[32px]">{t(`steps.${id}.title`)}</h3>
                <p className="text-muted mt-3 text-[16px]">{t(`steps.${id}.text`)}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </DayCarousel>
    </Section>
  );
}
