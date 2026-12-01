import { Database, Globe2, Zap } from "lucide-react";
import { getTranslations } from "next-intl/server";

const items = [
  { key: "cache", icon: Zap },
  { key: "edge", icon: Globe2 },
  { key: "data", icon: Database },
] as const;

async function FeatureGrid() {
  const t = await getTranslations("home.features");

  return (
    <section
      id="features"
      className="mx-auto w-full max-w-[1400px] scroll-mt-24 px-4 py-20 sm:px-6 lg:py-28"
    >
      <div className="max-w-2xl">
        <p className="font-mono text-[11px] tracking-[0.1em] text-mute uppercase">
          {t("eyebrow")}
        </p>
        <h2 className="mt-3 text-display-lg text-ink">{t("title")}</h2>
        <p className="mt-4 max-w-xl text-body-lg text-body">{t("body")}</p>
      </div>

      <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(({ key, icon: Icon }, index) => (
          <article
            key={key}
            className="group relative flex flex-col overflow-hidden rounded-lg bg-card p-6 shadow-ds-2 transition-shadow duration-300 hover:shadow-ds-4"
          >
            <div className="flex size-10 items-center justify-center rounded-md bg-canvas-soft-2 text-ink shadow-ds-1">
              <Icon className="size-[18px]" strokeWidth={1.75} />
            </div>

            <h3 className="mt-5 text-display-sm text-ink">
              {t(`items.${key}.title`)}
            </h3>
            <p className="mt-2 text-sm leading-6 text-body">
              {t(`items.${key}.body`)}
            </p>

            <div
              aria-hidden="true"
              className="mt-8 h-16 rounded-md border border-hairline bg-canvas-soft"
            >
              <div className="flex h-full items-end gap-1 p-3">
                {Array.from({ length: 18 }).map((_, bar) => (
                  <span
                    key={bar}
                    className="flex-1 rounded-[1px] bg-hairline"
                    style={{
                      height: `${20 + ((bar * 37 + index * 23) % 70)}%`,
                      opacity: bar % 6 === index ? 1 : 0.65,
                      backgroundColor:
                        bar % 6 === index
                          ? "var(--ink)"
                          : "var(--hairline)",
                    }}
                  />
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default FeatureGrid;
