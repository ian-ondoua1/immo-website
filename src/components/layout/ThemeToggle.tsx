"use client";

import { Moon, Sun } from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/cn";

/**
 * Bascule sombre / clair : pose data-theme="light" sur <html> et retient le
 * choix dans localStorage (relu par le script anti-flash du layout).
 * L'icône affichée est gérée en CSS ([data-theme]) : pas d'état React,
 * donc pas de décalage d'hydratation.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const t = useTranslations("Nav");

  const toggle = () => {
    const root = document.documentElement;
    const light = root.dataset.theme !== "light";
    if (light) root.dataset.theme = "light";
    else delete root.dataset.theme;
    try {
      localStorage.setItem("theme", light ? "light" : "dark");
    } catch {
      /* stockage indisponible (navigation privée…) : le choix vaut pour la page. */
    }
  };

  return (
    <button
      type="button"
      aria-label={t("toggleTheme")}
      onClick={toggle}
      className={cn(
        "border-line-strong hover:border-brand-red-light grid size-11 shrink-0 cursor-pointer place-items-center border transition-colors",
        className,
      )}
    >
      <Sun aria-hidden="true" className="when-dark size-5" />
      <Moon aria-hidden="true" className="when-light size-5" />
    </button>
  );
}
