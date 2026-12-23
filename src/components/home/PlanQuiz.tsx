"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { buttonClasses } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { FREQUENCES, OBJECTIFS, recommander, type Frequence, type Objectif } from "@/lib/quiz";
import type { Forfait } from "@/lib/types";
import { whatsappUrl } from "@/lib/whatsapp";

type PlanName = { id: Forfait["id"]; nom: string };

function Toggle({
  pressed,
  onClick,
  children,
}: {
  pressed: boolean;
  onClick: () => void;
  children: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={cn(
        "min-h-11 border-2 px-5 py-3 text-left text-[16px] font-semibold transition-colors",
        pressed
          ? "border-ink bg-ink text-white"
          : "text-ink hover:border-ink border-[#CFCFCF] bg-white",
      )}
    >
      {children}
    </button>
  );
}

/** Quiz « Quel forfait est fait pour toi ? » (§6.1). */
export function PlanQuiz({ plans }: { plans: PlanName[] }) {
  const t = useTranslations("Quiz");
  const tw = useTranslations("WhatsApp");
  const [objectif, setObjectif] = useState<Objectif>("muscle");
  const [frequence, setFrequence] = useState<Frequence>("mid");

  const { forfait, raison } = recommander(objectif, frequence);
  const nom = plans.find((p) => p.id === forfait)?.nom ?? forfait;

  return (
    <div className="mt-12 grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
      <div className="space-y-10">
        <fieldset>
          <legend className="text-lg font-bold">{t("q1")}</legend>
          <div className="mt-4 flex flex-wrap gap-3">
            {OBJECTIFS.map((o) => (
              <Toggle key={o} pressed={objectif === o} onClick={() => setObjectif(o)}>
                {t(`q1Options.${o}`)}
              </Toggle>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="text-lg font-bold">{t("q2")}</legend>
          <div className="mt-4 flex flex-wrap gap-3">
            {FREQUENCES.map((f) => (
              <Toggle key={f} pressed={frequence === f} onClick={() => setFrequence(f)}>
                {t(`q2Options.${f}`)}
              </Toggle>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="bg-ink p-8 text-white md:p-10" aria-live="polite" aria-atomic="true">
        <p className="eyebrow">{t("resultLabel")}</p>
        <p className="h2 mt-4">{nom}</p>
        <p className="text-muted-2 mt-4 text-lg">{t(`reasons.${raison}`)}</p>
        <a
          href={whatsappUrl(tw("planMessage", { plan: nom }))}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonClasses("primary", "md", "mt-8")}
        >
          {t("choose")}
        </a>
      </div>
    </div>
  );
}
