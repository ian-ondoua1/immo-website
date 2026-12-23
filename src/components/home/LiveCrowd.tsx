"use client";

import { useEffect, useState } from "react";
import { useFormatter, useTranslations } from "next-intl";
import { cn } from "@/lib/cn";
import type { Affluence } from "@/lib/types";

const REFRESH_MS = 60_000;

function isAffluence(value: unknown): value is Affluence {
  const v = value as Partial<Affluence> | null;
  return (
    !!v &&
    typeof v.personnes === "number" &&
    typeof v.capacite === "number" &&
    (v.niveau === "calme" || v.niveau === "moyen" || v.niveau === "plein") &&
    typeof v.majA === "string"
  );
}

/** Carte « En direct » : affluence de la salle, rafraîchie toutes les 60 s (pause si l'onglet est caché). */
export function LiveCrowd({
  initial,
  salleNom,
  className,
}: {
  initial: Affluence;
  salleNom: string;
  className?: string;
}) {
  const t = useTranslations("LiveCrowd");
  const format = useFormatter();
  const [data, setData] = useState<Affluence>(initial);

  useEffect(() => {
    let timer: ReturnType<typeof setInterval> | undefined;
    let cancelled = false;
    let lastUpdate = Date.parse(initial.majA);

    const load = async () => {
      try {
        const res = await fetch(`/api/affluence?salle=${encodeURIComponent(initial.salle)}`, {
          cache: "no-store",
        });
        if (!res.ok) return;
        const json: unknown = await res.json();
        if (!cancelled && isAffluence(json)) {
          lastUpdate = Date.now();
          setData({ ...json, ouvert: json.ouvert ?? true });
        }
      } catch {
        // Réseau indisponible : on garde la dernière valeur.
      }
    };
    const stop = () => timer && clearInterval(timer);
    const start = () => {
      stop();
      timer = setInterval(load, REFRESH_MS);
    };
    const onVisibility = () => {
      if (document.visibilityState !== "visible") return stop();
      if (Date.now() - lastUpdate >= REFRESH_MS) load();
      start();
    };

    // La page est mise en cache quelques minutes : on rafraîchit si la valeur initiale est ancienne.
    if (Date.now() - lastUpdate >= REFRESH_MS) load();
    start();
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelled = true;
      stop();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [initial.salle, initial.majA]);

  const ratio = data.capacite > 0 ? Math.min(1, data.personnes / data.capacite) : 0;
  const message = data.ouvert === false ? t("closed") : t(data.niveau);

  return (
    <div className={cn("border-line-2 bg-ink/90 w-full max-w-[320px] border p-5", className)}>
      <p className="text-brand-red-light flex items-center gap-3 text-[13px] font-bold tracking-[3px]">
        <span className="live-dot" aria-hidden="true" />
        {t("live", { salle: salleNom.toUpperCase() })}
      </p>
      <p className="mt-3 flex items-baseline gap-2">
        <span className="font-display text-6xl leading-none">{data.personnes}</span>
        <span className="text-muted-2">
          {t("people")}{" "}
          <span className="text-muted">· {t("capacity", { capacite: data.capacite })}</span>
        </span>
      </p>
      <div
        role="meter"
        aria-label={t("fillLabel")}
        aria-valuemin={0}
        aria-valuemax={data.capacite}
        aria-valuenow={data.personnes}
        className="bg-line-2 mt-4 h-2"
      >
        <div
          className="bg-brand-red h-full transition-[width] duration-700"
          style={{ width: `${Math.round(ratio * 100)}%` }}
        />
      </div>
      <p className="mt-3 text-[15px] text-white">{message}</p>
      <p className="text-muted mt-1 text-xs">
        {t("updated", {
          time: format.dateTime(new Date(data.majA), { hour: "2-digit", minute: "2-digit" }),
        })}
      </p>
    </div>
  );
}
