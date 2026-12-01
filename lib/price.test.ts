import { describe, expect, it } from "vitest";
import { formatPrice } from "./price";

describe("formatPrice", () => {
  it("formats cents for each supported locale", () => {
    expect(formatPrice(1999, "en")).toContain("19.99");
    expect(formatPrice(1999, "el")).toContain("19,99");
  });

  it("uses the euro symbol", () => {
    expect(formatPrice(999, "en")).toContain("€");
    expect(formatPrice(999, "el")).toContain("€");
  });

  it("formats zero", () => {
    expect(formatPrice(0, "en")).toContain("0.00");
  });

  it("falls back to English for unknown locales", () => {
    expect(formatPrice(1999, "fr")).toContain("19.99");
  });
});
