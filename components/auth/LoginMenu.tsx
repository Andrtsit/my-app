"use client";

import { useSession, signOut } from "next-auth/react";
import { LogOut } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link, useRouter } from "@/i18n/navigation";
import { Skeleton } from "@/components/ui/skeleton";

export default function LoginMenu() {
  const t = useTranslations("nav");
  const router = useRouter();
  const { data: session, status } = useSession();

  if (status === "loading") {
    return <Skeleton className="h-7 w-24 rounded-md" />;
  }

  if (!session) {
    return (
      <div className="hidden items-center gap-1.5 sm:flex">
        <Link
          href="/login"
          className="inline-flex h-7 items-center justify-center rounded-md px-2.5 text-[13px] font-medium text-ink transition-colors hover:bg-canvas-soft-2"
        >
          {t("login")}
        </Link>
        <Link
          href="/register"
          className="inline-flex h-7 items-center justify-center rounded-md bg-primary px-2.5 text-[13px] font-medium text-primary-foreground transition-opacity hover:opacity-85"
        >
          {t("signup")}
        </Link>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-1.5">
      <span className="hidden max-w-32 truncate text-[13px] font-medium text-body lg:inline">
        {session.user.name ?? session.user.email}
      </span>
      <button
        type="button"
        aria-label={t("logout")}
        title={t("logout")}
        onClick={async () => {
          await signOut({ redirect: false });
          router.refresh();
        }}
        className="inline-flex size-8 cursor-pointer items-center justify-center rounded-md border border-hairline bg-canvas text-body transition-colors hover:bg-canvas-soft-2 hover:text-ink"
      >
        <LogOut className="size-4" />
      </button>
    </div>
  );
}
