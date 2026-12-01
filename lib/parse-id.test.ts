import { describe, expect, it } from "vitest";
import { parseId } from "./parse-id";

describe("parseId", () => {
  it("accepts positive integers", () => {
    expect(parseId("1")).toBe(1);
    expect(parseId("49")).toBe(49);
    expect(parseId(String(2 ** 31 - 1))).toBe(2 ** 31 - 1);
  });

  it("rejects values that are not positive integers", () => {
    expect(parseId("0")).toBeNull();
    expect(parseId("-3")).toBeNull();
    expect(parseId("1.5")).toBeNull();
    expect(parseId("abc")).toBeNull();
    expect(parseId("")).toBeNull();
    expect(parseId("1e3")).toBe(1000);
  });

  it("rejects integers outside the int32 range", () => {
    expect(parseId(String(2 ** 31))).toBeNull();
    expect(parseId("99999999999")).toBeNull();
  });
});
