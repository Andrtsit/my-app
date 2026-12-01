import { describe, expect, it } from "vitest";
import { localize } from "./localize";

describe("localize", () => {
  const value = { en: "Classic Hoodie", el: "Κλασικό Φούτερ" };

  it("returns the requested locale", () => {
    expect(localize(value, "en")).toBe("Classic Hoodie");
    expect(localize(value, "el")).toBe("Κλασικό Φούτερ");
  });

  it("falls back to English for unknown locales or missing translations", () => {
    expect(localize(value, "fr")).toBe("Classic Hoodie");
    expect(localize({ en: "Only English" }, "el")).toBe("Only English");
  });

  it("returns an empty string for missing or malformed values", () => {
    expect(localize(null, "en")).toBe("");
    expect(localize(undefined, "en")).toBe("");
    expect(localize("not-an-object", "en")).toBe("");
    expect(localize({ el: "Greek only" }, "en")).toBe("");
  });
});
