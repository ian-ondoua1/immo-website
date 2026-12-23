"use client";

import { Fragment } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/cn";

export function LocaleSwitcher({
  className,
  onNavigate,
}: {
  className?: string;
  onNavigate?: () => void;
}) {
  const t = useTranslations("Nav");
  const current = useLocale();
  const pathname = usePathname();

  return (
    <div
      role="group"
      aria-label={t("language")}
      className={cn("flex items-center gap-1 text-sm font-bold", className)}
    >
      {routing.locales.map((locale, i) => (
        <Fragment key={locale}>
          {i > 0 && (
            <span aria-hidden="true" className="text-line-strong">
              |
            </span>
          )}
          <Link
            href={pathname}
            locale={locale}
            lang={locale}
            hrefLang={locale}
            onClick={onNavigate}
            aria-label={locale === "fr" ? t("localeFr") : t("localeEn")}
            aria-current={locale === current ? "true" : undefined}
            className={cn(
              "inline-flex min-h-11 min-w-11 items-center justify-center px-1 transition-colors",
              locale === current ? "text-white" : "text-muted hover:text-white",
            )}
          >
            {locale.toUpperCase()}
          </Link>
        </Fragment>
      ))}
    </div>
  );
}
