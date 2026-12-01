import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

type Messages = { [key: string]: string | string[] | Messages };

function load(name: string): Messages {
  return JSON.parse(
    readFileSync(path.join(process.cwd(), "messages", `${name}.json`), "utf8")
  ) as Messages;
}

function keyPaths(value: Messages, prefix = ""): string[] {
  return Object.entries(value).flatMap(([key, child]) => {
    const path = prefix ? `${prefix}.${key}` : key;
    if (typeof child === "string" || Array.isArray(child)) return [path];
    return keyPaths(child, path);
  });
}

function emptyPaths(value: Messages, prefix = ""): string[] {
  return Object.entries(value).flatMap(([key, child]) => {
    const path = prefix ? `${prefix}.${key}` : key;
    if (typeof child === "string") return child.trim() ? [] : [path];
    if (Array.isArray(child)) {
      return child.some((entry) => !entry.trim()) ? [path] : [];
    }
    return emptyPaths(child, path);
  });
}

describe("translations", () => {
  const en = load("en");
  const el = load("el");

  it("keeps English and Greek in sync", () => {
    expect(keyPaths(el).sort()).toEqual(keyPaths(en).sort());
  });

  it("does not ship empty strings", () => {
    expect(emptyPaths(en)).toEqual([]);
    expect(emptyPaths(el)).toEqual([]);
  });
});
