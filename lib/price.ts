const INTL_LOCALES: Record<string, string> = {
  el: "el-GR",
  en: "en-US",
};

/**
 * Prices are stored in cents. Format them for the active locale so the
 * storefront never shows Greek formatting to an English visitor.
 */
export function formatPrice(cents: number, locale = "en"): string {
  return new Intl.NumberFormat(INTL_LOCALES[locale] ?? "en-US", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(cents / 100);
}
