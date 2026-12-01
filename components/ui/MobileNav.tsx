"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";

const items = [
  { href: "/", key: "home" },
  { href: "/menu", key: "catalog" },
  { href: "/#features", key: "features" },
  { href: "/#pricing", key: "pricing" },
] as const;

export default function MobileNav() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? t("closeMenu") : t("menu")}
        aria-expanded={open}
        aria-controls="mobile-nav"
        className="inline-flex size-8 items-center justify-center rounded-md border border-hairline bg-canvas text-ink transition-colors hover:bg-canvas-soft-2"
      >
        {open ? <X className="size-4" /> : <Menu className="size-4" />}
      </button>

      <div
        id="mobile-nav"
        hidden={!open}
        className="absolute inset-x-0 top-16 border-b border-hairline bg-canvas p-4 shadow-ds-3"
      >
        <nav aria-label={t("menu")} className="flex flex-col gap-1">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={cn(
                "rounded-md px-3 py-2.5 text-sm font-medium text-body transition-colors hover:bg-canvas-soft-2 hover:text-ink",
                pathname === item.href && "bg-canvas-soft-2 text-ink"
              )}
            >
              {t(item.key)}
            </Link>
          ))}
          <div className="mt-3 grid grid-cols-2 gap-2 border-t border-hairline pt-3">
            <Link
              href="/login"
              onClick={() => setOpen(false)}
              className="inline-flex h-9 items-center justify-center rounded-md border border-hairline bg-canvas text-sm font-medium text-ink transition-colors hover:bg-canvas-soft-2"
            >
              {t("login")}
            </Link>
            <Link
              href="/register"
              onClick={() => setOpen(false)}
              className="inline-flex h-9 items-center justify-center rounded-md bg-primary text-sm font-medium text-primary-foreground transition-opacity hover:opacity-85"
            >
              {t("signup")}
            </Link>
          </div>
        </nav>
      </div>
    </div>
  );
}
