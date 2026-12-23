import { getTranslations } from "next-intl/server";
import type { ServiceId } from "@/lib/types";

const ITEMS: ServiceId[] = [
  "musculation",
  "cardio",
  "cours",
  "hammam",
  "sauna",
  "massage",
  "coiffure",
  "lifting",
];

/** Bandeau rouge défilant (CSS, 30 s, arrêté en mode « réduire les animations »). */
export async function Marquee() {
  const [t, tm] = await Promise.all([getTranslations("Services"), getTranslations("Marquee")]);
  // Deux copies identiques : l'animation glisse de -50 % pour boucler sans saut.
  const copy = [...ITEMS, ...ITEMS];

  return (
    <div className="on-red bg-brand-red overflow-hidden py-5 text-white">
      <p className="sr-only">
        {tm("label")} : {ITEMS.map((id) => t(id)).join(", ")}
      </p>
      <div className="marquee-track flex w-max" aria-hidden="true">
        {[0, 1].map((n) => (
          <ul key={n} className="flex shrink-0 items-center">
            {copy.map((id, i) => (
              <li
                key={`${id}-${i}`}
                className="font-display flex items-center text-[28px] leading-none tracking-[0.5px] whitespace-nowrap uppercase lg:text-4xl"
              >
                <span className="px-6">{t(id)}</span>
                <span className="text-ink text-base">●</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
