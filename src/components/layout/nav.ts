import type { ComponentProps } from "react";
import type { Link } from "@/i18n/navigation";

type Href = ComponentProps<typeof Link>["href"];

export type NavKey = "complexe" | "forfaits" | "planning" | "salles" | "application";

/** Menu principal (§4 du brief). */
export const NAV_ITEMS: { key: NavKey; href: Href }[] = [
  { key: "complexe", href: { pathname: "/", hash: "journee" } },
  { key: "forfaits", href: "/forfaits" },
  { key: "planning", href: "/planning" },
  { key: "salles", href: "/salles" },
  { key: "application", href: { pathname: "/", hash: "application" } },
];
