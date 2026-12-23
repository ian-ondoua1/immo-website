import type { ReactNode } from "react";
import { Container } from "./Container";
import { SectionTitle } from "./SectionTitle";

/** En-tête des pages secondaires (H1). */
export function PageHeader({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: ReactNode;
  title: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="border-line bg-ink relative overflow-hidden border-b">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-200px] size-[640px] rounded-full bg-[radial-gradient(circle,rgba(225,6,0,.22),transparent_65%)]"
      />
      <Container className="relative py-16 lg:py-24">
        <SectionTitle as="h1" eyebrow={eyebrow} title={title} intro={intro} />
        {children}
      </Container>
    </div>
  );
}
