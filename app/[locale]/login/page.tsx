import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import AuthShell from "@/components/auth/AuthShell";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("auth");
  return { title: t("login.title") };
}

export default function LoginPage() {
  return <AuthShell mode="login" />;
}
