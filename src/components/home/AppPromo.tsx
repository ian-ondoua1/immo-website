import Image from "next/image";
import {
  BatteryMedium,
  CalendarDays,
  Check,
  House,
  QrCode,
  Signal,
  UserRound,
  Wifi,
} from "lucide-react";
import { getTranslations } from "next-intl/server";
import type { ReactNode } from "react";
import { IconApple, IconGooglePlay } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { getSiteInfo } from "@/lib/api";

const FEATURES = ["card", "subscription", "booking", "payment"] as const;

/** QR code décoratif (motif fixe, généré au rendu serveur). */
function FakeQr() {
  const size = 25;
  // Un seul tracé SVG pour tous les modules (évite des centaines d'éléments dans le DOM).
  let d = "";
  const inFinder = (x: number, y: number) =>
    (x < 8 && y < 8) || (x >= size - 8 && y < 8) || (x < 8 && y >= size - 8);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      if (inFinder(x, y)) continue;
      const v = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
      if (v - Math.floor(v) > 0.52) d += `M${x} ${y}h1v1h-1z`;
    }
  }
  const finder = (x: number, y: number) => (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y} width="7" height="7" fill="#0B0B0B" />
      <rect x={x + 1} y={y + 1} width="5" height="5" fill="#fff" />
      <rect x={x + 2} y={y + 2} width="3" height="3" fill="#0B0B0B" />
    </g>
  );
  return (
    <svg viewBox={`0 0 ${size} ${size}`} className="size-full" shapeRendering="crispEdges">
      <rect width={size} height={size} fill="#fff" />
      <path d={d} fill="#0B0B0B" />
      {finder(0, 0)}
      {finder(size - 7, 0)}
      {finder(0, size - 7)}
    </svg>
  );
}

function StoreButton({
  href,
  icon,
  small,
  label,
}: {
  href: string | null;
  icon: ReactNode;
  small: string;
  label: string;
}) {
  const content = (
    <>
      {icon}
      <span className="flex flex-col text-left leading-tight">
        <span className="text-[11px] font-semibold">{small}</span>
        <span className="text-[17px] font-bold">{label}</span>
      </span>
    </>
  );
  const cls = "inline-flex min-h-14 items-center gap-3 bg-ink px-5 py-2.5 text-white";
  if (!href) {
    return (
      <span aria-disabled="true" className={`${cls} cursor-not-allowed opacity-70`}>
        {content}
      </span>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`${cls} hover:bg-black`}>
      {content}
    </a>
  );
}

export async function AppPromo() {
  const t = await getTranslations("App");
  const { applications } = getSiteInfo();

  return (
    <Section id="application" tone="red" labelledBy="app-title" className="overflow-hidden">
      <div className="grid items-center gap-14 lg:grid-cols-[1.2fr_1fr]">
        <Reveal>
          <SectionTitle
            id="app-title"
            tone="red"
            eyebrow={t("eyebrow")}
            title={t("title")}
            intro={t("text")}
          />
          <ul className="mt-10 space-y-4">
            {FEATURES.map((f) => (
              <li key={f} className="flex gap-4 text-lg font-semibold">
                <span className="text-brand-red mt-0.5 grid size-7 shrink-0 place-items-center bg-white">
                  <Check aria-hidden="true" className="size-5" strokeWidth={3} />
                </span>
                {t(`features.${f}`)}
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap gap-4">
            <StoreButton
              href={applications.googlePlay}
              icon={<IconGooglePlay className="size-7" />}
              small={applications.googlePlay ? t("availableOn") : t("storeSoon")}
              label={t("googlePlay")}
            />
            <StoreButton
              href={applications.appStore}
              icon={<IconApple className="size-7" />}
              small={applications.appStore ? t("availableOn") : t("storeSoon")}
              label={t("appStore")}
            />
          </div>
        </Reveal>

        {/* Maquette de téléphone en CSS */}
        <div role="img" aria-label={t("mockupLabel")} className="mx-auto">
          <div
            aria-hidden="true"
            className="border-ink relative w-[280px] rounded-[44px] border-[10px] bg-[#0b0b0b] shadow-[0_30px_60px_rgba(0,0,0,.45)] ring-1 ring-white/20"
          >
            {/* Boutons physiques sur la tranche */}
            <div className="absolute top-20 -left-[12px] h-8 w-[3px] rounded-l bg-[#2a2a2a]" />
            <div className="absolute top-32 -left-[12px] h-12 w-[3px] rounded-l bg-[#2a2a2a]" />
            <div className="absolute top-28 -right-[12px] h-16 w-[3px] rounded-r bg-[#2a2a2a]" />

            <div className="bg-ink-2 relative overflow-hidden rounded-[34px] px-5 pt-3 pb-3">
              {/* Reflet d'écran */}
              <div className="pointer-events-none absolute inset-0 z-20 bg-[linear-gradient(115deg,rgba(255,255,255,.06)_0%,rgba(255,255,255,.02)_30%,transparent_45%)]" />

              {/* Barre d'état : heure + encoche + icônes système */}
              <div className="relative flex h-6 items-center justify-between text-[11px] font-semibold text-white">
                <span className="pl-1 tracking-[0.5px]">09:41</span>
                <div className="absolute left-1/2 h-[22px] w-20 -translate-x-1/2 rounded-full bg-[#0b0b0b]" />
                <span className="flex items-center gap-1">
                  <Signal className="size-3" strokeWidth={2.5} />
                  <Wifi className="size-3" strokeWidth={2.5} />
                  <BatteryMedium className="size-4" strokeWidth={2} />
                </span>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <span className="font-display text-sm tracking-[0.5px] uppercase">
                  Immo<span className="text-brand-red-light">fitness</span>
                </span>
                <Image
                  src="/images/logo.png"
                  width={28}
                  height={28}
                  alt=""
                  className="size-7 rounded-full ring-1 ring-white/20"
                />
              </div>
              <p className="text-muted mt-4 text-sm">{t("mockup.hello")}</p>
              <div className="border-line-strong bg-ink mt-4 border p-4">
                <div className="flex items-center justify-between">
                  <span className="text-brand-red-light text-[11px] font-bold tracking-[2px]">
                    {t("mockup.accessCard")}
                  </span>
                  <QrCode className="text-muted size-4" />
                </div>
                <div className="mx-auto mt-3 size-36 bg-white p-2">
                  <FakeQr />
                </div>
                <p className="text-muted mt-3 text-center text-[11px]">{t("mockup.scan")}</p>
              </div>
              <div className="border-line-strong bg-ink mt-4 border p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold">{t("mockup.plan")}</span>
                  <span className="rounded-full bg-[#1E3A23] px-2 py-0.5 text-[11px] font-bold text-[#6EE787]">
                    {t("mockup.active")}
                  </span>
                </div>
                <p className="text-muted-2 mt-2 text-xs">{t("mockup.daysLeft")}</p>
                <div className="bg-line-2 mt-2 h-1.5">
                  <div className="bg-brand-red h-full w-[60%]" />
                </div>
              </div>
              <div className="on-red bg-brand-red text-white mt-4 py-3 text-center text-sm font-bold">
                {t("mockup.renew")}
              </div>

              {/* Barre de navigation de l'app */}
              <div className="border-line-strong mt-4 flex items-center justify-around border-t pt-3">
                <House className="text-brand-red-light size-5" />
                <QrCode className="text-muted size-5" />
                <CalendarDays className="text-muted size-5" />
                <UserRound className="text-muted size-5" />
              </div>

              {/* Indicateur d'accueil iOS */}
              <div className="mx-auto mt-3 h-1 w-24 rounded-full bg-white/30" />
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
