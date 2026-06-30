// @vitest-environment node

import { describe, it, expect } from "vitest";
import { readdirSync } from "fs";
import { resolve } from "path";
import { uiComponents } from "../catalog";

describe("catalog consistency", () => {
  const uiDir = resolve(__dirname, "..");
  const tsxFiles = readdirSync(uiDir)
    .filter((f) => f.endsWith(".tsx") && !f.startsWith("__"))
    .map((f) => f.replace(".tsx", ""));

  const catalogNames = uiComponents.map((c) => c.name);

  it("every ui/ component has a catalog entry", () => {
    const missing = tsxFiles.filter((f) => !catalogNames.includes(f));
    expect(missing).toEqual([]);
  });

  it("every catalog entry has a ui/ component", () => {
    const missing = catalogNames.filter((n) => !tsxFiles.includes(n));
    expect(missing).toEqual([]);
  });

  it("no duplicate catalog entries", () => {
    const dupes = catalogNames.filter((n, i) => catalogNames.indexOf(n) !== i);
    expect(dupes).toEqual([]);
  });
});
