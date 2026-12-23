"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { buttonClasses } from "@/components/ui/Button";
import { LocaleSwitcher } from "./LocaleSwitcher";
import { NAV_ITEMS } from "./nav";

export function MobileMenu() {
  const t = useTranslations("Nav");
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    panel?.querySelector<HTMLElement>("a, button")?.focus();
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      // Garde le focus dans le menu ouvert.
      if (e.key === "Tab" && panel) {
        const focusables = [
          toggleRef.current,
          ...panel.querySelectorAll<HTMLElement>("a, button"),
        ].filter((el): el is HTMLElement => !!el);
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };
    const onResize = () => {
      if (window.matchMedia("(min-width: 64rem)").matches) setOpen(false);
    };

    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={toggleRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? t("closeMenu") : t("openMenu")}
        onClick={() => setOpen((v) => !v)}
        className="-mr-2 grid size-11 place-items-center text-white"
      >
        {open ? (
          <X aria-hidden="true" className="size-7" />
        ) : (
          <Menu aria-hidden="true" className="size-7" />
        )}
      </button>

      {open && (
        <div
          ref={panelRef}
          id={panelId}
          className="border-line bg-ink fixed inset-x-0 top-[72px] bottom-0 z-40 overflow-y-auto border-t"
        >
          <nav aria-label={t("mainNav")} className="px-5 py-8">
            <ul className="flex flex-col">
              {NAV_ITEMS.map((item) => (
                <li key={item.key} className="border-line border-b">
                  <Link
                    href={item.href}
                    onClick={close}
                    className="font-display block py-4 text-4xl leading-none tracking-[0.5px] uppercase"
                  >
                    {t(item.key)}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-6">
              <Link
                href="/essai"
                onClick={close}
                className={buttonClasses("primary", "md", "w-full")}
              >
                {t("trial")}
              </Link>
              <LocaleSwitcher onNavigate={close} />
            </div>
          </nav>
        </div>
      )}
    </div>
  );
}
