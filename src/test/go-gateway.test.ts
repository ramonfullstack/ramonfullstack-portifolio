import { describe, expect, it } from "vitest";
import { LANGS } from "@/lib/i18n";
import { cases, filterCases, getCase } from "@/lib/site/cases";

describe("Go Resilient Gateway entry", () => {
  it("is listed once as a live, featured product with demo and source links", () => {
    expect(cases.filter((c) => c.slug === "go-resilient-gateway")).toHaveLength(
      1,
    );
    const c = getCase("go-resilient-gateway");
    expect(c?.group).toBe("products");
    expect(c?.status).toBe("live");
    expect(c?.featured).toBe(true);
    expect(c?.live).toBe("https://go-resilient-gateway.vercel.app");
    expect(c?.repo).toBe(
      "https://github.com/ramonfullstack/go-resilient-gateway",
    );
  });

  it("is found by the Go stack filter in every language", () => {
    for (const lang of LANGS) {
      expect(filterCases(lang, { stack: "Go" }).map((c) => c.slug)).toContain(
        "go-resilient-gateway",
      );
    }
  });

  it("states that it is a portfolio project with a simulated demo upstream", () => {
    const caveat = getCase("go-resilient-gateway")?.caveat;
    expect(caveat?.pt).toMatch(/não usado em produção/);
    expect(caveat?.en).toMatch(/not used in production/);
    expect(caveat?.es).toMatch(/no usado en producción/);
  });
});
