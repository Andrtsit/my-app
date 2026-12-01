import { getLocale, getTranslations } from "next-intl/server";
import ProductCard from "@/components/product/ProductCard";
import { getProducts } from "@/lib/data/products";

async function Menu() {
  const [products, t, locale] = await Promise.all([
    getProducts(),
    getTranslations("menu"),
    getLocale(),
  ]);

  return (
    <div className="mx-auto w-full max-w-[1400px] px-4 py-12 sm:px-6 lg:py-16">
      <header className="flex flex-wrap items-end justify-between gap-6 border-b border-hairline pb-8">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] tracking-[0.1em] text-mute uppercase">
            {t("eyebrow")}
          </p>
          <h1 className="mt-3 text-display-lg text-ink">{t("title")}</h1>
          <p className="mt-3 max-w-lg text-body-md text-body">{t("body")}</p>
        </div>

        <span className="inline-flex items-center gap-2 rounded-pill border border-hairline bg-canvas px-3 py-1.5 font-mono text-[11px] tracking-[0.06em] text-body uppercase shadow-ds-1">
          <span className="size-1.5 rounded-full bg-link" />
          {t("productCount", { count: products.length })}
        </span>
      </header>

      {products.length === 0 ? (
        <div className="mt-16 flex flex-col items-center justify-center rounded-xl border border-dashed border-hairline bg-canvas-soft px-6 py-20 text-center">
          <p className="text-display-sm text-ink">{t("empty.title")}</p>
          <p className="mt-2 max-w-sm text-sm text-body">{t("empty.body")}</p>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              locale={locale}
              index={index}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Menu;
