"use client";

import { useEffect } from "react";
import { useTranslations } from "next-intl";
import { ArrowLeft, RotateCcw } from "lucide-react";
import { Link } from "@/i18n/navigation";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const t = useTranslations("errors");

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto flex min-h-[60svh] w-full max-w-[1400px] flex-col items-center justify-center px-4 py-20 text-center sm:px-6">
      <p className="font-mono text-[11px] tracking-[0.1em] text-mute uppercase">
        {t("eyebrow")}
      </p>
      <h1 className="mt-3 text-display-lg text-ink">{t("title")}</h1>
      <p className="mt-3 max-w-md text-body-md text-body">{t("body")}</p>
      {error.digest && (
        <p className="mt-4 rounded-md border border-hairline bg-canvas px-3 py-1.5 font-mono text-[11px] text-mute">
          {error.digest}
        </p>
      )}

      <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
        <button
          type="button"
          onClick={reset}
          className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-pill bg-primary px-5 text-sm font-medium text-primary-foreground shadow-ds-2 transition-transform hover:-translate-y-0.5"
        >
          <RotateCcw className="size-4" />
          {t("retry")}
        </button>
        <Link
          href="/"
          className="inline-flex h-11 items-center gap-2 rounded-pill border border-hairline bg-canvas px-5 text-sm font-medium text-ink shadow-ds-1 transition-colors hover:bg-canvas-soft-2"
        >
          <ArrowLeft className="size-4" />
          {t("home")}
        </Link>
      </div>
    </div>
  );
}
