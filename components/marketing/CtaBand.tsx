import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

async function CtaBand() {
  const t = await getTranslations("home.cta");

  return (
    <section className="relative overflow-hidden border-y border-hairline bg-canvas-soft">
      <div aria-hidden="true" className="hero-mesh absolute inset-0 opacity-35 blur-2xl" />
      <div aria-hidden="true" className="grain" />

      <div className="relative mx-auto flex w-full max-w-[1400px] flex-col items-center px-4 py-24 text-center sm:px-6 lg:py-32">
        <p className="font-mono text-[11px] tracking-[0.1em] text-mute uppercase">
          {t("eyebrow")}
        </p>
        <h2 className="mt-3 max-w-2xl text-display-lg text-ink">{t("title")}</h2>
        <p className="mt-4 max-w-xl text-body-lg text-body">{t("body")}</p>

        <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row">
          <Link
            href="/register"
            className="inline-flex h-12 items-center gap-2 rounded-pill bg-primary px-6 text-base font-medium text-primary-foreground shadow-ds-2 transition-transform hover:-translate-y-0.5"
          >
            {t("primary")}
            <ArrowRight className="size-4" />
          </Link>
          <Link
            href="/menu"
            className="inline-flex h-12 items-center rounded-pill border border-hairline bg-canvas px-6 text-base font-medium text-ink shadow-ds-2 transition-colors hover:bg-canvas-soft-2"
          >
            {t("secondary")}
          </Link>
        </div>
      </div>
    </section>
  );
}

export default CtaBand;
