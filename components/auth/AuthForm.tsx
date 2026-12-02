"use client";

import { useState, useTransition } from "react";
import { signIn } from "next-auth/react";
import { useLocale, useTranslations } from "next-intl";
import { AlertCircle, Loader2 } from "lucide-react";
import { useRouter, Link } from "@/i18n/navigation";
import { registerUser } from "@/app/actions/auth";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const fieldClassName =
  "h-10 rounded-md border-hairline bg-canvas px-3 text-sm text-ink shadow-ds-1 placeholder:text-mute focus-visible:border-ink focus-visible:ring-2 focus-visible:ring-ink/10";

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47a5.53 5.53 0 0 1-2.4 3.63v3h3.88c2.27-2.09 3.54-5.17 3.54-8.87Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.94-2.91l-3.88-3c-1.08.72-2.45 1.16-4.06 1.16-3.13 0-5.78-2.11-6.73-4.96H1.26v3.09A11.99 11.99 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29a7.22 7.22 0 0 1 0-4.58V6.62H1.26a11.99 11.99 0 0 0 0 10.76l4.01-3.09Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.76 0 3.34.61 4.59 1.8l3.44-3.44A11.94 11.94 0 0 0 12 0 11.99 11.99 0 0 0 1.26 6.62l4.01 3.09C6.22 6.86 8.87 4.75 12 4.75Z"
      />
    </svg>
  );
}

export default function AuthForm({
  mode,
  googleEnabled = false,
}: {
  mode: "login" | "register";
  googleEnabled?: boolean;
}) {
  const t = useTranslations("auth");
  const locale = useLocale();
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const [isOAuthPending, setIsOAuthPending] = useState(false);
  const isLogin = mode === "login";

  function handleGoogleSignIn() {
    setError(null);
    setIsOAuthPending(true);
    void signIn("google", { redirectTo: `/${locale}/menu` });
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const email = String(form.get("email"));
    const password = String(form.get("password"));
    const name = String(form.get("name") ?? "");

    setError(null);
    startTransition(async () => {
      if (mode === "register") {
        const res = await registerUser({ email, password, name });
        if (!res.ok) {
          setError(res.error);
          return;
        }
      }

      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (result?.error) {
        setError(t("errors.invalidCredentials"));
        return;
      }

      router.push("/menu");
      router.refresh();
    });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      {googleEnabled && (
        <>
          <Button
            type="button"
            variant="outline"
            onClick={handleGoogleSignIn}
            disabled={isOAuthPending || isPending}
            className="h-11 w-full cursor-pointer rounded-pill border-hairline bg-canvas text-sm text-ink shadow-ds-1 hover:bg-canvas-soft-2"
          >
            {isOAuthPending ? (
              <Loader2 className="animate-spin" />
            ) : (
              <GoogleIcon />
            )}
            {t("oauth.google")}
          </Button>

          <div className="flex items-center gap-3" aria-hidden="true">
            <span className="h-px flex-1 bg-hairline" />
            <span className="font-mono text-[10px] tracking-[0.08em] text-mute uppercase">
              {t("oauth.or")}
            </span>
            <span className="h-px flex-1 bg-hairline" />
          </div>
        </>
      )}

      {!isLogin && (
        <div className="flex flex-col gap-2">
          <Label htmlFor="name" className="text-[13px] text-body">
            {t("fields.name")}
          </Label>
          <Input
            id="name"
            name="name"
            placeholder={t("fields.namePlaceholder")}
            autoComplete="name"
            className={fieldClassName}
          />
        </div>
      )}

      <div className="flex flex-col gap-2">
        <Label htmlFor="email" className="text-[13px] text-body">
          {t("fields.email")}
        </Label>
        <Input
          id="email"
          name="email"
          type="email"
          placeholder={t("fields.emailPlaceholder")}
          autoComplete="email"
          required
          className={fieldClassName}
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="password" className="text-[13px] text-body">
          {t("fields.password")}
        </Label>
        <Input
          id="password"
          name="password"
          type="password"
          autoComplete={isLogin ? "current-password" : "new-password"}
          required
          minLength={8}
          placeholder={t("fields.passwordPlaceholder")}
          className={fieldClassName}
        />
        <p className="font-mono text-[10px] tracking-[0.04em] text-mute uppercase">
          {t("fields.passwordHint")}
        </p>
      </div>

      {error && (
        <Alert variant="destructive" className="rounded-md">
          <AlertCircle />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <Button
        type="submit"
        disabled={isPending}
        className="mt-1 h-11 w-full cursor-pointer rounded-pill bg-primary text-sm text-primary-foreground shadow-ds-2 hover:bg-primary/85"
      >
        {isPending && <Loader2 className="animate-spin" />}
        {t(`${mode}.submit`)}
      </Button>

      <p className="text-center text-sm text-body">
        <Link
          href={isLogin ? "/register" : "/login"}
          className="font-medium text-ink underline-offset-4 hover:underline"
        >
          {t(`${mode}.switch`)}
        </Link>
      </p>
    </form>
  );
}
