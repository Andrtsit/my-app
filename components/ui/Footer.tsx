import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import Logo from "./Logo";

async function Footer() {
  const t = await getTranslations("footer");
  const tn = await getTranslations("nav");

  const columns = [
    {
      title: t("product"),
      links: [
        { href: "/menu", label: tn("catalog") },
        { href: "/#pricing", label: tn("pricing") },
        { href: "/register", label: tn("signup") },
      ],
    },
    {
      title: t("platform"),
      links: [
        { href: "/#features", label: tn("features") },
        { href: "/#workloads", label: t("workloads") },
        { href: "/#catalog", label: t("showcase") },
      ],
    },
    {
      title: t("account"),
      links: [
        { href: "/login", label: tn("login") },
        { href: "/register", label: t("createAccount") },
        { href: "/cart", label: t("cart") },
      ],
    },
  ];

  return (
    <footer className="border-t border-hairline bg-canvas">
      <div className="mx-auto w-full max-w-[1400px] px-4 py-16 sm:px-6 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.6fr_repeat(3,1fr)]">
          <div className="max-w-xs">
            <Logo />
            <p className="mt-4 text-sm leading-6 text-body">{t("tagline")}</p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-pill bg-canvas-soft-2 px-3 py-1.5 font-mono text-[11px] uppercase tracking-wide text-body">
              <span className="size-1.5 rounded-full bg-link" />
              {t("status")}
            </div>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <h2 className="font-mono text-[11px] uppercase tracking-[0.08em] text-mute">
                {column.title}
              </h2>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-body transition-colors hover:text-ink"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-hairline pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-mute">© 2026 my.app — {t("rights")}</p>
          <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-mute">
            {t("built")}
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
