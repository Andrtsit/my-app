import { Check } from "lucide-react";
import { connection } from "next/server";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import AuthForm from "./AuthForm";

async function AuthShell({ mode }: { mode: "login" | "register" }) {
  // Read OAuth env vars at request time instead of baking them in at build.
  await connection();

  const t = await getTranslations("auth");
  const googleEnabled = Boolean(
    process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET
  );

  return (
    <div className="grid min-h-[calc(100svh-4rem)] lg:grid-cols-2">
      <div className="flex items-start justify-center px-4 py-14 sm:px-6 sm:py-20 lg:items-center">
        <div className="w-full max-w-sm">
          <p className="font-mono text-[11px] tracking-[0.1em] text-mute uppercase">
            {mode === "login"
              ? t("login.eyebrow")
              : t("register.eyebrow")}
          </p>
          <h1 className="mt-3 text-display-lg text-ink">
            {t(`${mode}.title`)}
          </h1>
          <p className="mt-3 text-sm leading-6 text-body">
            {t(`${mode}.description`)}
          </p>

          <div className="mt-8">
            <AuthForm mode={mode} googleEnabled={googleEnabled} />
          </div>

          <p className="mt-8 text-center">
            <Link
              href="/menu"
              className="font-mono text-[10px] tracking-[0.08em] text-mute uppercase underline-offset-4 hover:text-ink hover:underline"
            >
              {t("backToStore")}
            </Link>
          </p>
        </div>
      </div>

      <aside className="relative hidden overflow-hidden border-l border-hairline bg-primary text-primary-foreground lg:flex lg:flex-col lg:justify-between">
        <div
          aria-hidden="true"
          className="mesh-wash absolute inset-0 opacity-40"
        />
        <div aria-hidden="true" className="grain" />
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)",
            backgroundSize: "28px 28px",
            maskImage:
              "radial-gradient(ellipse 60% 60% at 50% 40%, #000 20%, transparent 75%)",
          }}
        />

        <div className="relative p-12">
          <p className="font-mono text-[11px] tracking-[0.12em] text-primary-foreground/50 uppercase">
            {t("aside.eyebrow")}
          </p>
        </div>

        <div className="relative px-12">
          <blockquote className="max-w-md text-display-md text-primary-foreground">
            {t("aside.quote")}
          </blockquote>
          <p className="mt-4 font-mono text-[11px] tracking-[0.08em] text-primary-foreground/50 uppercase">
            {t("aside.author")}
          </p>
        </div>

        <div className="relative p-12">
          <ul className="space-y-3">
            {(["one", "two", "three"] as const).map((key) => (
              <li
                key={key}
                className="flex items-center gap-3 text-sm text-primary-foreground/70"
              >
                <span className="flex size-5 items-center justify-center rounded-full border border-primary-foreground/25">
                  <Check className="size-3" />
                </span>
                {t(`aside.points.${key}`)}
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </div>
  );
}

export default AuthShell;
