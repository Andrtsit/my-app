import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, RotateCcw, Truck } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import AddToCartButton from "@/components/cart/AddToCartButton";
import ProductCard from "@/components/product/ProductCard";
import { getProduct, getProductIds, getProducts } from "@/lib/data/products";
import { localize } from "@/lib/helpers/localize";
import { parseId } from "@/lib/parse-id";
import { formatPrice } from "@/lib/price";

type Props = { params: Promise<{ id: string }> };

// Prerender every product at build time
export async function generateStaticParams() {
  const products = await getProductIds();
  return products.map((p) => ({ id: String(p.id) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const id = parseId((await params).id);
  if (!id) return {};

  const product = await getProduct(id);
  if (!product) return {};

  const locale = await getLocale();

  return {
    title: localize(product.title_ml, locale),
    description: localize(product.description_ml, locale) || undefined,
  };
}

export default async function ProductPage({ params }: Props) {
  const id = parseId((await params).id);
  if (!id) notFound();

  const product = await getProduct(id);
  if (!product) notFound();

  const [t, locale, allProducts] = await Promise.all([
    getTranslations("product"),
    getLocale(),
    getProducts(),
  ]);

  const title = localize(product.title_ml, locale);
  const description = localize(product.description_ml, locale);
  const related = allProducts.filter((item) => item.id !== product.id).slice(0, 3);
  const sku = `MY-${String(product.id).padStart(4, "0")}`;

  const specs = [
    { icon: Truck, key: "freeShipping" },
    { icon: RotateCcw, key: "returns" },
    { icon: Check, key: "carbon" },
  ] as const;

  return (
    <div className="mx-auto w-full max-w-[1400px] px-4 py-10 sm:px-6 lg:py-14">
      <Link
        href="/menu"
        className="inline-flex items-center gap-2 rounded-pill px-2 py-1.5 font-mono text-[11px] tracking-[0.06em] text-body uppercase transition-colors hover:bg-canvas-soft-2 hover:text-ink"
      >
        <ArrowLeft className="size-3.5" />
        {t("backToMenu")}
      </Link>

      <div className="mt-6 grid items-start gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
        <div className="relative aspect-square overflow-hidden rounded-xl border border-hairline bg-canvas-soft-2 shadow-ds-3">
          <Image
            src={product.imgSrc}
            alt={title}
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
          <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-pill border border-hairline bg-canvas/85 px-3 py-1 font-mono text-[10px] tracking-[0.08em] text-body uppercase backdrop-blur">
            <span className="size-1.5 rounded-full bg-link" />
            {t("inStock")}
          </span>
        </div>

        <div className="lg:py-2">
          <p className="font-mono text-[11px] tracking-[0.1em] text-mute uppercase">
            {t("eyebrow", { sku })}
          </p>
          <h1 className="mt-3 text-display-lg text-ink">{title}</h1>
          {description && (
            <p className="mt-4 max-w-prose text-body-lg text-body">
              {description}
            </p>
          )}

          <div className="mt-8 flex items-baseline gap-2 border-y border-hairline py-5">
            <span className="font-heading text-display-md text-ink">
              {formatPrice(product.price, locale)}
            </span>
            <span className="font-mono text-[11px] text-mute">
              {t("taxNote")}
            </span>
          </div>

          <div className="mt-6">
            <AddToCartButton
              large
              product={{
                id: product.id,
                title,
                price: product.price,
                imgSrc: product.imgSrc,
              }}
            />
          </div>

          <dl className="mt-8 divide-y divide-hairline border-y border-hairline">
            {specs.map(({ icon: Icon, key }) => (
              <div
                key={key}
                className="flex items-center gap-3 py-3.5 text-sm text-body"
              >
                <Icon className="size-4 text-mute" strokeWidth={1.75} />
                {t(`specs.${key}`)}
              </div>
            ))}
          </dl>

          <dl className="mt-6 space-y-2 font-mono text-[11px] tracking-[0.04em] uppercase">
            <div className="flex justify-between gap-4">
              <dt className="text-mute">{t("details.sku")}</dt>
              <dd className="text-body">{sku}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-mute">{t("details.category")}</dt>
              <dd className="text-body">{t("details.categoryValue")}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-mute">{t("details.availability")}</dt>
              <dd className="text-body">{t("inStock")}</dd>
            </div>
          </dl>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-20 border-t border-hairline pt-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] tracking-[0.1em] text-mute uppercase">
                {t("related.eyebrow")}
              </p>
              <h2 className="mt-2 text-display-md text-ink">
                {t("related.title")}
              </h2>
            </div>
            <Link
              href="/menu"
              className="text-sm font-medium text-body underline-offset-4 transition-colors hover:text-ink hover:underline"
            >
              {t("related.viewAll")}
            </Link>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item, index) => (
              <ProductCard
                key={item.id}
                product={item}
                locale={locale}
                index={index}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
