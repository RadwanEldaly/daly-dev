import fs from "node:fs";
import path from "node:path";
import { describe, it, expect } from "vitest";
import { KNOWN_EN_ROUTES } from "@/lib/en-routes";

function discoverEnRoutes(dir: string, prefix = "/en"): string[] {
  const routes: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      routes.push(...discoverEnRoutes(full, `${prefix}/${entry.name}`));
    } else if (entry.name === "page.tsx" || entry.name === "opengraph-image.tsx") {
      routes.push(entry.name === "opengraph-image.tsx" ? `${prefix}/opengraph-image` : prefix);
    }
  }
  return routes;
}

describe("KNOWN_EN_ROUTES sync", () => {
  it("contains every /en route present on disk and no stale routes", () => {
    const enDir = path.resolve(process.cwd(), "src/app/en");
    const diskRoutes = discoverEnRoutes(enDir).sort();
    const configRoutes = Array.from(KNOWN_EN_ROUTES).sort();
    expect(configRoutes).toEqual(diskRoutes);
  });
});
