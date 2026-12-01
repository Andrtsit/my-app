import { ArrowUpRight, Check } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

async function ShowcaseBand() {
  const t = await getTranslations("home.workloads");

  return (
    <section
      id="workloads"
      className="relative scroll-mt-16 overflow-hidden border-y border-hairline bg-primary text-primary-foreground"
    >
      <div aria-hidden="true" className="mesh-wash absolute inset-0 opacity-25" />
      <div aria-hidden="true" className="grain" />

      <div className="relative mx-auto grid w-full max-w-[1400px] items-center gap-14 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:py-28">
        <div>
          <p className="font-mono text-[11px] tracking-[0.1em] text-primary-foreground/60 uppercase">
            {t("eyebrow")}
          </p>
          <h2 className="mt-3 max-w-md text-display-lg text-primary-foreground">
            {t("title")}
          </h2>
          <p className="mt-4 max-w-md text-body-lg text-primary-foreground/70">
            {t("body")}
          </p>

          <ul className="mt-8 space-y-3">
            {(["one", "two", "three"] as const).map((key) => (
              <li key={key} className="flex items-start gap-3 text-sm">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border border-primary-foreground/25">
                  <Check className="size-3" strokeWidth={2.25} />
                </span>
                <span className="text-primary-foreground/80">
                  {t(`bullets.${key}`)}
                </span>
              </li>
            ))}
          </ul>

          <Link
            href="/menu"
            className="mt-9 inline-flex h-11 items-center gap-2 rounded-pill bg-canvas px-5 text-sm font-medium text-ink shadow-ds-1 transition-transform hover:-translate-y-0.5"
          >
            {t("cta")}
            <ArrowUpRight className="size-4" />
          </Link>
        </div>

        <div className="relative">
          <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0b0b0b] text-[#ededed] shadow-ds-5">
            <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
              <span className="size-2 rounded-full bg-white/20" />
              <span className="size-2 rounded-full bg-white/15" />
              <span className="size-2 rounded-full bg-white/10" />
              <span className="ml-3 font-mono text-[11px] tracking-wide text-white/40">
                ~/my-app
              </span>
              <span className="ml-auto rounded-[4px] bg-white/5 px-2 py-0.5 font-mono text-[10px] text-white/40">
                zsh
              </span>
            </div>

            <pre className="overflow-x-auto p-5 font-mono text-code leading-7">
              <code>
                <span className="text-white/40">$ </span>
                <span className="text-white">npx create-my-app@latest</span>
                {"\n"}
                <span className="text-[#50e3c2]">✓</span>{" "}
                <span className="text-white/80">Scaffolded 42 components</span>
                {"\n"}
                <span className="text-[#50e3c2]">✓</span>{" "}
                <span className="text-white/80">
                  Prerendered <span className="text-[#f9cb28]">48 routes</span>{" "}
                  in 1.71s
                </span>
                {"\n"}
                <span className="text-[#50e3c2]">✓</span>{" "}
                <span className="text-white/80">Cache hits 99.98%</span>
                {"\n"}
                <span className="text-white/40">▲</span>{" "}
                <span className="text-white">Deployed to the edge</span>
                {"\n"}
                <span className="text-white/40">
                  https://my-app.vercel.app
                </span>
                {"\n\n"}
                <span className="text-white/40">$ </span>
                <span className="inline-block h-4 w-[7px] translate-y-[2px] animate-pulse bg-white/70" />
              </code>
            </pre>
          </div>

          <div className="mt-3 grid grid-cols-3 gap-3">
            {[
              { value: "48", label: t("stats.routes") },
              { value: "1.7s", label: t("stats.build") },
              { value: "99.98%", label: t("stats.cache") },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-lg border border-primary-foreground/15 bg-primary-foreground/5 px-4 py-3 backdrop-blur"
              >
                <p className="font-mono text-lg tracking-tight text-primary-foreground">
                  {stat.value}
                </p>
                <p className="mt-0.5 font-mono text-[10px] tracking-[0.08em] text-primary-foreground/50 uppercase">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ShowcaseBand;
