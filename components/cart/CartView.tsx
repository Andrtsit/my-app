"use client";

import Image from "next/image";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { formatPrice } from "@/lib/price";
import { selectCount, selectTotal, useCartStore } from "@/store/cart";
import { cn } from "@/lib/utils";

const FREE_SHIPPING_THRESHOLD = 5000; // cents
const SHIPPING_FEE = 490; // cents

export default function CartView() {
  const t = useTranslations("cart");
  const locale = useLocale();

  const items = useCartStore((s) => s.items);
  const count = useCartStore(selectCount);
  const subtotal = useCartStore(selectTotal);
  const isDelivery = useCartStore((s) => s.isDelivery);
  const toggleOrderType = useCartStore((s) => s.toggleOrderType);
  const setQuantity = useCartStore((s) => s.setQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const clear = useCartStore((s) => s.clear);

  const shipping =
    subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;

  return (
    <div className="mx-auto w-full max-w-[1400px] px-4 py-12 sm:px-6 lg:py-16">
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-hairline pb-8">
        <div>
          <p className="font-mono text-[11px] tracking-[0.1em] text-mute uppercase">
            {t("eyebrow")}
          </p>
          <h1 className="mt-3 text-display-lg text-ink">{t("title")}</h1>
        </div>
        <span className="font-mono text-[11px] tracking-[0.06em] text-body uppercase">
          {t("itemCount", { count })}
        </span>
      </header>

      {items.length === 0 ? (
        <div className="mt-12 flex flex-col items-center justify-center rounded-xl bg-card px-6 py-20 text-center shadow-ds-2">
          <span className="flex size-12 items-center justify-center rounded-full bg-canvas-soft-2 text-body shadow-ds-1">
            <ShoppingBag className="size-5" strokeWidth={1.75} />
          </span>
          <h2 className="mt-5 text-display-sm text-ink">{t("emptyTitle")}</h2>
          <p className="mt-2 max-w-sm text-sm text-body">{t("emptyBody")}</p>
          <Link
            href="/menu"
            className="mt-7 inline-flex h-11 items-center gap-2 rounded-pill bg-primary px-5 text-sm font-medium text-primary-foreground shadow-ds-2 transition-transform hover:-translate-y-0.5"
          >
            {t("emptyCta")}
            <ArrowRight className="size-4" />
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid items-start gap-8 lg:grid-cols-[1.6fr_1fr] lg:gap-12">
          <div>
            <div className="mb-3 flex items-center justify-between">
              <div className="inline-flex rounded-md border border-hairline bg-canvas p-0.5 shadow-ds-1">
                <button
                  type="button"
                  onClick={() => !isDelivery && toggleOrderType()}
                  aria-pressed={isDelivery}
                  className={cn(
                    "cursor-pointer rounded-[4px] px-3 py-1.5 text-[13px] font-medium transition-colors",
                    isDelivery
                      ? "bg-primary text-primary-foreground"
                      : "text-body hover:text-ink"
                  )}
                >
                  {t("delivery")}
                </button>
                <button
                  type="button"
                  onClick={() => isDelivery && toggleOrderType()}
                  aria-pressed={!isDelivery}
                  className={cn(
                    "cursor-pointer rounded-[4px] px-3 py-1.5 text-[13px] font-medium transition-colors",
                    !isDelivery
                      ? "bg-primary text-primary-foreground"
                      : "text-body hover:text-ink"
                  )}
                >
                  {t("takeaway")}
                </button>
              </div>

              <button
                type="button"
                onClick={clear}
                className="cursor-pointer text-[13px] text-mute underline-offset-4 transition-colors hover:text-ink hover:underline"
              >
                {t("clear")}
              </button>
            </div>

            <ul className="divide-y divide-hairline overflow-hidden rounded-xl bg-card shadow-ds-2">
              {items.map((item) => (
                <li key={item.id} className="flex gap-4 p-4 sm:p-5">
                  <Link
                    href={`/product/${item.id}`}
                    className="relative size-20 shrink-0 overflow-hidden rounded-md bg-canvas-soft-2 sm:size-24"
                  >
                    <Image
                      src={item.imgSrc}
                      alt={item.title}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </Link>

                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <Link
                        href={`/product/${item.id}`}
                        className="truncate text-[15px] font-medium text-ink hover:underline"
                      >
                        {item.title}
                      </Link>
                      <span className="shrink-0 font-mono text-[13px] text-ink tabular-nums">
                        {formatPrice(item.price * item.quantity, locale)}
                      </span>
                    </div>

                    <p className="mt-0.5 font-mono text-[11px] text-mute">
                      {formatPrice(item.price, locale)} / {t("unit")}
                    </p>

                    <div className="mt-auto flex items-center justify-between gap-3 pt-3">
                      <div className="inline-flex items-center rounded-md border border-hairline bg-canvas">
                        <button
                          type="button"
                          aria-label={t("decrease")}
                          onClick={() => setQuantity(item.id, item.quantity - 1)}
                          className="inline-flex size-8 cursor-pointer items-center justify-center text-body transition-colors hover:text-ink"
                        >
                          <Minus className="size-3.5" />
                        </button>
                        <span className="w-7 text-center font-mono text-[12px] text-ink tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label={t("increase")}
                          onClick={() => setQuantity(item.id, item.quantity + 1)}
                          className="inline-flex size-8 cursor-pointer items-center justify-center text-body transition-colors hover:text-ink"
                        >
                          <Plus className="size-3.5" />
                        </button>
                      </div>

                      <button
                        type="button"
                        aria-label={t("remove")}
                        onClick={() => removeItem(item.id)}
                        className="inline-flex size-8 cursor-pointer items-center justify-center rounded-md text-mute transition-colors hover:bg-canvas-soft-2 hover:text-destructive"
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <aside className="rounded-xl bg-primary p-6 text-primary-foreground shadow-ds-4 lg:sticky lg:top-24">
            <h2 className="text-display-sm text-primary-foreground">
              {t("summary")}
            </h2>

            <dl className="mt-6 space-y-3 text-sm">
              <div className="flex items-center justify-between gap-4">
                <dt className="text-primary-foreground/60">{t("subtotal")}</dt>
                <dd className="font-mono tabular-nums">
                  {formatPrice(subtotal, locale)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-primary-foreground/60">{t("shipping")}</dt>
                <dd className="font-mono tabular-nums">
                  {shipping === 0 ? t("free") : formatPrice(shipping, locale)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 border-t border-primary-foreground/15 pt-4">
                <dt className="text-primary-foreground/80">{t("total")}</dt>
                <dd className="font-heading text-display-sm text-primary-foreground tabular-nums">
                  {formatPrice(total, locale)}
                </dd>
              </div>
            </dl>

            <button
              type="button"
              disabled
              title={t("checkoutNote")}
              className="mt-6 inline-flex h-11 w-full cursor-not-allowed items-center justify-center rounded-pill bg-canvas text-sm font-medium text-ink opacity-90"
            >
              {t("checkout")}
            </button>

            <p className="mt-3 text-center font-mono text-[10px] tracking-[0.06em] text-primary-foreground/50 uppercase">
              {t("checkoutNote")}
            </p>
          </aside>
        </div>
      )}
    </div>
  );
}
