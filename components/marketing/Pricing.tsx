import { Check } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

const tiers = ["hobby", "pro", "scale"] as const;

async function Pricing() {
  const t = await getTranslations("home.pricing");

  return (
    <section
      id="pricing"
      className="mx-auto w-full max-w-[1400px] scroll-mt-20 px-4 py-20 sm:px-6 lg:py-28"
    >
      <div className="mx-auto max-w-2xl text-center">
        <p className="font-mono text-[11px] tracking-[0.1em] text-mute uppercase">
          {t("eyebrow")}
        </p>
        <h2 className="mt-3 text-display-lg text-ink">{t("title")}</h2>
        <p className="mt-4 text-body-lg text-body">{t("body")}</p>
      </div>

      <div className="mt-12 grid gap-3 lg:grid-cols-3">
        {tiers.map((tier) => {
          const featured = tier === "pro";
          const features = t.raw(`tiers.${tier}.features`) as string[];

          return (
            <article
              key={tier}
              className={
                featured
                  ? "relative flex flex-col rounded-xl bg-primary p-8 text-primary-foreground shadow-ds-5"
                  : "relative flex flex-col rounded-xl bg-card p-8 text-ink shadow-ds-3"
              }
            >
              {featured && (
                <span className="absolute top-6 right-6 rounded-full border border-primary-foreground/25 px-2.5 py-1 font-mono text-[10px] tracking-[0.08em] text-primary-foreground/80 uppercase">
                  {t("popular")}
                </span>
              )}

              <h3
                className={
                  featured
                    ? "text-display-sm text-primary-foreground"
                    : "text-display-sm text-ink"
                }
              >
                {t(`tiers.${tier}.name`)}
              </h3>
              <p
                className={
                  featured
                    ? "mt-2 text-sm text-primary-foreground/65"
                    : "mt-2 text-sm text-body"
                }
              >
                {t(`tiers.${tier}.description`)}
              </p>

              <div className="mt-7 flex items-baseline gap-1.5">
                <span
                  className={
                    featured
                      ? "font-heading text-display-xl text-primary-foreground"
                      : "font-heading text-display-xl text-ink"
                  }
                >
                  {t(`tiers.${tier}.price`)}
                </span>
                <span
                  className={
                    featured
                      ? "font-mono text-[11px] text-primary-foreground/50"
                      : "font-mono text-[11px] text-mute"
                  }
                >
                  {t(`tiers.${tier}.period`)}
                </span>
              </div>

              <ul className="mt-7 flex-1 space-y-3">
                {features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <Check
                      className={
                        featured
                          ? "mt-0.5 size-4 shrink-0 text-primary-foreground/60"
                          : "mt-0.5 size-4 shrink-0 text-ink/40"
                      }
                      strokeWidth={2}
                    />
                    <span
                      className={
                        featured
                          ? "text-sm text-primary-foreground/80"
                          : "text-sm text-body"
                      }
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <Link
                href={featured ? "/register" : "/login"}
                className={
                  featured
                    ? "mt-8 inline-flex h-11 w-full items-center justify-center rounded-pill bg-canvas text-sm font-medium text-ink transition-transform hover:-translate-y-0.5"
                    : "mt-8 inline-flex h-11 w-full items-center justify-center rounded-pill border border-hairline bg-canvas text-sm font-medium text-ink shadow-ds-1 transition-colors hover:bg-canvas-soft-2"
                }
              >
                {t(`tiers.${tier}.cta`)}
              </Link>
            </article>
          );
        })}
      </div>

      <p className="mt-8 text-center font-mono text-[11px] tracking-[0.06em] text-mute uppercase">
        {t("note")}
      </p>
    </section>
  );
}

export default Pricing;
