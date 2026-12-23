import { Check } from "lucide-react";
import { getFormatter, getLocale, getTranslations } from "next-intl/server";
import { ButtonLink } from "@/components/ui/Button";
import { TO_COMPLETE } from "@/lib/constants";
import { cn } from "@/lib/cn";
import type { Forfait, Locale } from "@/lib/types";
import { whatsappUrl } from "@/lib/whatsapp";

export async function PlanCards({
  plans,
  headingAs: Heading = "h3",
}: {
  plans: Forfait[];
  headingAs?: "h2" | "h3";
}) {
  const locale = (await getLocale()) as Locale;
  const [t, tc, tw, format] = await Promise.all([
    getTranslations("Plans"),
    getTranslations("Common"),
    getTranslations("WhatsApp"),
    getFormatter(),
  ]);

  return (
    <ul className="grid gap-6 lg:grid-cols-3">
      {plans.map((plan) => {
        const featured = !!plan.misEnAvant;
        const nom = plan.nom[locale];
        return (
          <li
            key={plan.id}
            className={cn(
              "relative flex flex-col border p-9",
              featured
                ? "on-red border-brand-red bg-brand-red text-white"
                : "border-line-strong bg-ink",
            )}
          >
            {featured && (
              <p className="bg-ink absolute top-0 right-0 px-3 py-1.5 text-[12px] font-bold tracking-[2px] text-white">
                {t("popular")}
              </p>
            )}
            <Heading className="h3">{nom}</Heading>
            <p className="mt-6">
              <span className="font-display block text-[44px] leading-none tracking-[0.5px]">
                {plan.prixFcfa === null ? TO_COMPLETE : format.number(plan.prixFcfa)}
              </span>
              <span
                className={cn(
                  "mt-2 block text-[15px] font-semibold",
                  featured ? "text-white" : "text-muted",
                )}
              >
                {tc("perMonth")}
              </span>
            </p>
            <p className="sr-only">{t("includes")}</p>
            <ul
              className={cn(
                "mt-8 flex-1 space-y-3 border-t pt-8",
                featured ? "border-white/30" : "border-line-2",
              )}
            >
              {plan.avantages.map((a) => (
                <li key={a.fr} className="flex gap-3">
                  <Check
                    aria-hidden="true"
                    className={cn(
                      "mt-1 size-5 shrink-0",
                      featured ? "text-white" : "text-brand-red-light",
                    )}
                  />
                  <span>{a[locale]}</span>
                </li>
              ))}
            </ul>
            <ButtonLink
              href={whatsappUrl(tw("planMessage", { plan: nom }))}
              external
              variant={featured ? "light" : "secondary"}
              className="mt-10 w-full"
            >
              {t("choose")}
            </ButtonLink>
          </li>
        );
      })}
    </ul>
  );
}
