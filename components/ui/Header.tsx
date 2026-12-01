import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import ThemeToggle from "../theme/ThemeToggle";
import CartBadge from "../cart/CartBadge";
import LoginMenu from "../auth/LoginMenu";
import LanguageSelector from "../LanguageSelector";
import { Skeleton } from "./skeleton";
import Logo from "./Logo";
import MobileNav from "./MobileNav";

async function Header() {
  const t = await getTranslations("nav");

  const links = [
    { href: "/", label: t("home") },
    { href: "/menu", label: t("catalog") },
    { href: "/#features", label: t("features") },
    { href: "/#pricing", label: t("pricing") },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-canvas/85 backdrop-blur-xl">
      <div className="relative mx-auto flex h-16 w-full max-w-[1400px] items-center gap-5 px-4 sm:px-6">
        <Logo />

        <nav aria-label={t("menu")} className="hidden items-center gap-0.5 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-pill px-3 py-1.5 text-sm font-medium text-body transition-colors hover:bg-canvas-soft-2 hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-1.5">
          <div className="hidden sm:block">
            <Suspense fallback={<Skeleton className="h-8 w-28" />}>
              <LanguageSelector />
            </Suspense>
          </div>
          <ThemeToggle />
          <CartBadge />
          <Suspense fallback={<Skeleton className="h-7 w-20" />}>
            <LoginMenu />
          </Suspense>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}

export default Header;
