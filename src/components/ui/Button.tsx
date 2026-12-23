import type { ComponentProps, ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "secondary" | "secondaryDark" | "light" | "dark";
type Size = "md" | "sm";

const variants: Record<ButtonVariant, string> = {
  primary: "on-red bg-brand-red text-white hover:bg-[#c00500]",
  secondary: "border-2 border-white text-white hover:bg-white hover:text-ink",
  secondaryDark: "border-2 border-ink text-ink hover:bg-ink hover:text-white",
  light: "bg-white text-ink hover:bg-ink hover:text-white",
  dark: "bg-ink text-white hover:bg-black",
};

const sizes: Record<Size, { solid: string; outline: string }> = {
  md: { solid: "px-7 py-[18px] text-base", outline: "px-[26px] py-4 text-base" },
  sm: { solid: "px-5 py-3 text-sm", outline: "px-[18px] py-2.5 text-sm" },
};

export function buttonClasses(
  variant: ButtonVariant = "primary",
  size: Size = "md",
  className?: string,
) {
  const outline = variant === "secondary" || variant === "secondaryDark";
  return cn(
    "inline-flex min-h-11 items-center justify-center gap-2 text-center font-bold leading-tight transition-colors",
    sizes[size][outline ? "outline" : "solid"],
    variants[variant],
    className,
  );
}

type LinkHref = ComponentProps<typeof Link>["href"];

type ButtonLinkProps = {
  href: LinkHref;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: Size;
  className?: string;
  /** Lien externe (WhatsApp, Google Maps…) : nouvel onglet. */
  external?: boolean;
  "aria-label"?: string;
};

/** Lien en forme de bouton. Liens internes via next-intl (préfixe de langue automatique). */
export function ButtonLink({
  href,
  children,
  variant,
  size,
  className,
  external,
  ...rest
}: ButtonLinkProps) {
  const cls = buttonClasses(variant, size, className);
  if (typeof href === "string" && external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls} {...rest}>
        {children}
      </a>
    );
  }
  if (typeof href === "string" && /^(#|tel:|mailto:|https?:)/.test(href)) {
    return (
      <a href={href} className={cls} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {children}
    </Link>
  );
}

/** Bouton désactivé (lien pas encore disponible, cours complet…). */
export function DisabledButton({
  children,
  variant,
  size,
  className,
  title,
}: {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: Size;
  className?: string;
  title?: string;
}) {
  return (
    <span
      aria-disabled="true"
      title={title}
      className={buttonClasses(
        variant,
        size,
        cn("pointer-events-none cursor-not-allowed opacity-50", className),
      )}
    >
      {children}
    </span>
  );
}
