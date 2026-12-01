import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import HeroScene from "@/components/landing/HeroScene";
import LogoStrip from "@/components/marketing/LogoStrip";
import FeatureGrid from "@/components/marketing/FeatureGrid";
import ShowcaseBand from "@/components/marketing/ShowcaseBand";
import CatalogPreview from "@/components/marketing/CatalogPreview";
import Pricing from "@/components/marketing/Pricing";
import CtaBand from "@/components/marketing/CtaBand";

export default async function Home() {
  const t = await getTranslations("home.hero");

  return (
    <>
      <section className="relative isolate overflow-hidden border-b border-hairline">
        <HeroScene />

        <div className="relative z-10 mx-auto flex min-h-[calc(100svh-4rem)] w-full max-w-[1400px] flex-col items-center justify-center px-4 pt-16 pb-44 text-center sm:px-6">
          <span className="animate-fade inline-flex items-center gap-2 rounded-pill border border-hairline bg-canvas/70 px-3 py-1.5 font-mono text-[11px] tracking-[0.08em] text-body uppercase shadow-ds-1 backdrop-blur">
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-[linear-gradient(90deg,var(--develop-start),var(--preview-end),var(--ship-end))]"
            />
            {t("badge")}
          </span>

          <h1 className="animate-rise mt-7 max-w-3xl text-[40px] leading-[1.04] tracking-[-0.05em] text-ink sm:text-display-xl">
            {t("title")}
          </h1>

          <p
            className="animate-rise mt-5 max-w-xl text-body-lg text-body"
            style={{ animationDelay: "80ms" }}
          >
            {t("body")}
          </p>

          <div
            className="animate-rise mt-8 flex flex-col items-center gap-3 sm:flex-row"
            style={{ animationDelay: "160ms" }}
          >
            <Link
              href="/menu"
              className="inline-flex h-12 items-center gap-2 rounded-pill bg-primary px-6 text-base font-medium text-primary-foreground shadow-ds-2 transition-transform hover:-translate-y-0.5"
            >
              {t("primary")}
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/register"
              className="inline-flex h-12 items-center rounded-pill border border-hairline bg-canvas/80 px-6 text-base font-medium text-ink shadow-ds-2 backdrop-blur transition-colors hover:bg-canvas"
            >
              {t("secondary")}
            </Link>
          </div>

          <p
            className="animate-rise mt-7 rounded-pill bg-canvas/60 px-3 py-1 font-mono text-[11px] tracking-[0.08em] text-mute uppercase backdrop-blur-sm"
            style={{ animationDelay: "240ms" }}
          >
            {t("caption")}
          </p>
        </div>
      </section>

      <LogoStrip />
      <FeatureGrid />
      <ShowcaseBand />
      <CatalogPreview />
      <Pricing />
      <CtaBand />
    </>
  );
}
