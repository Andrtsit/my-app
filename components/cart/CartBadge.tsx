"use client";

import { ShoppingBag } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { formatPrice } from "@/lib/price";
import { selectCount, selectTotal, useCartStore } from "@/store/cart";

export default function CartBadge() {
  const t = useTranslations("cart");
  const locale = useLocale();
  const count = useCartStore(selectCount);
  const total = useCartStore(selectTotal);

  return (
    <Link
      href="/cart"
      aria-label={t("openCart", { count })}
      className="group inline-flex h-8 items-center gap-1.5 rounded-md border border-hairline bg-canvas px-2 text-ink transition-colors hover:bg-canvas-soft-2"
    >
      <ShoppingBag className="size-4" />
      <span className="text-[13px] font-medium tabular-nums">{count}</span>
      <span className="hidden font-mono text-[11px] text-mute tabular-nums sm:inline">
        {formatPrice(total, locale)}
      </span>
    </Link>
  );
}
