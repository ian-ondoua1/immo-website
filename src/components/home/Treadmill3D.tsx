"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

/**
 * Photo détourée du tapis (fond transparent). Affichée au plus à 529 px de large (voir .tm-photo).
 * Photo plus grande, même cadrage : changer seulement width / height ci-dessous.
 */
const PHOTO = { src: "/images/tapis-de-course.png", width: 529, height: 559 };

/**
 * Coins de la surface du tapis, en px sur l'image ramenée à 529 px de large :
 * avant gauche, avant droit (côté console), arrière droit, arrière gauche.
 */
const BELT = {
  frontLeft: [93, 352],
  frontRight: [212, 324],
  rearRight: [477, 432],
  rearLeft: [342, 482],
} as const;

const px = ([x, y]: readonly [number, number]) => `${x}px ${y}px`;
const BELT_CLIP = `polygon(${px(BELT.frontLeft)}, ${px(BELT.frontRight)}, ${px(BELT.rearRight)}, ${px(BELT.rearLeft)})`;

/**
 * Plan du tapis : un carré de 100 × 100 px projeté sur la surface (u = largeur, v = sens de la course).
 * Les lignes défilent le long de v, de la console vers l'arrière, comme une vraie bande.
 */
const [ox, oy] = BELT.frontLeft;
const e1 = [(BELT.frontRight[0] - ox) / 100, (BELT.frontRight[1] - oy) / 100];
const e2 = [(BELT.rearLeft[0] - ox) / 100, (BELT.rearLeft[1] - oy) / 100];
const BELT_MATRIX = `matrix(${e1[0]}, ${e1[1]}, ${e2[0]}, ${e2[1]}, ${ox}, ${oy}) translate(-10px, -10px)`;

export function Treadmill3D({ label }: { label: string }) {
  const sceneRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  // Légère inclinaison (±8°) qui suit la souris. Jamais au toucher, ni en mode animations réduites.
  useEffect(() => {
    const scene = sceneRef.current;
    const stage = stageRef.current;
    if (!scene || !stage) return;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduce) return;

    let frame = 0;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = scene.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        stage.style.setProperty("--tilt-y", `${(nx * 16).toFixed(2)}deg`);
        stage.style.setProperty("--tilt-x", `${(-ny * 16).toFixed(2)}deg`);
      });
    };
    const onLeave = () => {
      cancelAnimationFrame(frame);
      stage.style.setProperty("--tilt-x", "0deg");
      stage.style.setProperty("--tilt-y", "0deg");
    };

    scene.addEventListener("pointermove", onMove);
    scene.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      scene.removeEventListener("pointermove", onMove);
      scene.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div ref={sceneRef} role="img" aria-label={label} className="tm-scene">
      <div className="tm-halo" aria-hidden="true" />
      <div ref={stageRef} className="tm-stage" aria-hidden="true">
        <div className="tm-photo">
          <div className="tm-sway">
            <div className="tm-overlay">
              <div className="tm-floor" />
            </div>
            <Image
              src={PHOTO.src}
              width={PHOTO.width}
              height={PHOTO.height}
              alt=""
              priority
              quality={85}
              sizes="(min-width: 64rem) 529px, (min-width: 48rem) 413px, 318px"
              className="relative block select-none"
              draggable={false}
            />
            <div className="tm-overlay" style={{ clipPath: BELT_CLIP }}>
              <div className="tm-belt-plane" style={{ transform: BELT_MATRIX }}>
                <div className="tm-belt-lines" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
