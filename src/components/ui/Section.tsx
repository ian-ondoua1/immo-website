import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Container } from "./Container";

export type Tone = "ink" | "ink-2" | "white" | "red";

const tones: Record<Tone, string> = {
  ink: "bg-ink text-white",
  "ink-2": "bg-ink-2 text-white",
  white: "bg-white text-ink",
  red: "on-red bg-brand-red text-white",
};

export function Section({
  id,
  tone = "ink",
  children,
  className,
  labelledBy,
}: {
  id?: string;
  tone?: Tone;
  children: ReactNode;
  className?: string;
  labelledBy?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn("py-[72px] lg:py-[112px]", tones[tone], className)}
    >
      <Container>{children}</Container>
    </section>
  );
}
