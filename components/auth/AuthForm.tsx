"use client";

import { useState, useTransition } from "react";
import { signIn } from "next-auth/react";
import { useTranslations } from "next-intl";
import { AlertCircle, Loader2 } from "lucide-react";
import { useRouter, Link } from "@/i18n/navigation";
import { registerUser } from "@/app/actions/auth";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const fieldClassName =
  "h-10 rounded-md border-hairline bg-canvas px-3 text-sm text-ink shadow-ds-1 placeholder:text-mute focus-visible:border-ink focus-visible:ring-2 focus-visible:ring-ink/10";

export default function AuthForm({ mode }: { mode: "login" | "register" }) {
  const t = useTranslations("auth");
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const isLogin = mode === "login";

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
