import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { LocaleSwitcher } from "./LocaleSwitcher";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { ThemeToggle } from "./ThemeToggle";
import { NAV_ITEMS } from "./nav";

export async function Header() {
  const t = await getTranslations("Nav");

  return (
    <header className="border-line bg-ink/92 sticky top-0 z-50 border-b">
      <Container className="flex h-[72px] items-center justify-between gap-6">
        <Logo label={t("home")} />

        <nav aria-label={t("mainNav")} className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <li key={item.key}>
                <Link
                  href={item.href}
                  className="text-muted-2 text-[15px] font-semibold transition-colors hover:text-white"
                >
                  {t(item.key)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <ThemeToggle />
          <LocaleSwitcher />
          <ButtonLink href="/essai" size="sm">
            {t("trial")}
          </ButtonLink>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <MobileMenu />
        </div>
      </Container>
    </header>
  );
}
