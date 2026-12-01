import { ArrowLeft } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

async function NotFound() {
  const t = await getTranslations("notFound");

  return (
    <div className="mx-auto flex min-h-[60svh] w-full max-w-[1400px] flex-col items-center justify-center px-4 py-20 text-center sm:px-6">
      <p className="font-mono text-display-xl leading-none text-hairline">
        404
      </p>
      <h1 className="mt-4 text-display-lg text-ink">{t("title")}</h1>
      <p className="mt-3 max-w-md text-body-md text-body">{t("body")}</p>
      <Link
        href="/"
        className="mt-8 inline-flex h-11 items-center gap-2 rounded-pill bg-primary px-5 text-sm font-medium text-primary-foreground shadow-ds-2 transition-transform hover:-translate-y-0.5"
      >
        <ArrowLeft className="size-4" />
        {t("cta")}
      </Link>
    </div>
  );
}

export default NotFound;
