import { ArrowUpRight } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import ProductCard from "@/components/product/ProductCard";
import { getProducts } from "@/lib/data/products";

async function CatalogPreview() {
  const [products, t, locale] = await Promise.all([
    getProducts(),
    getTranslations("home.catalog"),
    getLocale(),
  ]);

  const featured = products.slice(0, 4);

  return (
    <section
      id="catalog"
      className="border-b border-hairline bg-canvas-soft-2 scroll-mt-20"
    >
      <div className="mx-auto w-full max-w-[1400px] px-4 py-20 sm:px-6 lg:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] tracking-[0.1em] text-mute uppercase">
              {t("eyebrow")}
            </p>
            <h2 className="mt-3 text-display-lg text-ink">{t("title")}</h2>
            <p className="mt-4 text-body-lg text-body">{t("body")}</p>
          </div>

          <Link
            href="/menu"
            className="inline-flex h-10 items-center gap-2 rounded-pill border border-hairline bg-canvas px-4 text-sm font-medium text-ink shadow-ds-1 transition-colors hover:bg-canvas-soft"
          >
            {t("viewAll", { count: products.length })}
            <ArrowUpRight className="size-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              locale={locale}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default CatalogPreview;
