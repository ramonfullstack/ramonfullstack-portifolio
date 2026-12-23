import { describe, expect, it } from "vitest";
import { LANGS } from "@/lib/i18n";
import { cases, filterCases, GROUPS } from "@/lib/site/cases";
import { copy } from "@/lib/site/copy";
import { experience } from "@/lib/site/content";

describe("portfolio cases", () => {
  it("documents ReleaseCost AI with its verified deployment limits", () => {
    const releaseCost = cases.find((c) => c.slug === "releasecost-ai");

    expect(releaseCost).toMatchObject({
      status: "building",
      live: "https://releasecostai.vercel.app",
      repo: "https://github.com/ramonfullstack/releasecostai",
    });
    expect(releaseCost?.summary.pt).toContain("API");
    expect(releaseCost?.caveat?.pt).toContain("503");
    expect(releaseCost?.summary.en.length).toBeGreaterThan(10);
    expect(releaseCost?.summary.es.length).toBeGreaterThan(10);
  });

  it("lists SENTINEL AI with its deployment and authentication limits", () => {
    const sentinel = cases.find((c) => c.slug === "sentinel-ai-platform");

    expect(sentinel).toMatchObject({
      status: "building",
      live: "https://sentinel-ai-platform-ramonfullstacks-projects.vercel.app",
      repo: "https://github.com/ramonfullstack/sentinel-ai-platform",
      featured: true,
    });
    expect(sentinel?.caveat?.pt).toContain("Vercel SSO");
    expect(sentinel?.summary.en.length).toBeGreaterThan(10);
    expect(sentinel?.summary.es.length).toBeGreaterThan(10);
  });

  it("has unique slugs and every summary in PT, EN and ES", () => {
    expect(new Set(cases.map((c) => c.slug)).size).toBe(cases.length);
    for (const c of cases) for (const l of LANGS) expect(c.summary[l].length).toBeGreaterThan(10);
  });

  it("keeps the 12 original GitHub projects and the 5 AI labs", () => {
    for (const s of ["gentask", "quarteto-mvp", "kosit-validator", "saas-whatsapp-multitenant", "projeto-ia-full", "clean-architecture-cqrs", "habit-quest", "etl-data", "processor-db", "voulki-test", "agro-brasil", "project-kadara"])
      expect(cases.some((c) => c.slug === s)).toBe(true);
    expect(cases.filter((c) => c.lab).map((c) => c.lab)).toEqual(["rag", "mcp", "pipeline", "langgraph", "fintech"]);
  });

  it("never labels labs or concepts as professional experience", () => {
    for (const c of cases.filter((x) => x.group === "labs" || x.group === "concepts")) expect(c.status).not.toBe("experience");
    expect(cases.find((c) => c.slug === "dgt-rag-mcp")?.status).toBe("poc");
  });

  it("filters by group, domain, stack and search text", () => {
    expect(filterCases("en", { group: "professional" }).every((c) => c.group === "professional")).toBe(true);
    expect(filterCases("en", { stack: "Kafka" }).map((c) => c.slug)).toEqual(["ecommerce-microservices"]);
    expect(filterCases("en", { domain: "reliability" }).some((c) => c.slug === "magalu-sre")).toBe(true);
    expect(filterCases("pt", { q: "flexcube" }).map((c) => c.slug)).toEqual(["ods-oracle-flexcube"]);
    expect(filterCases("en", { q: "zzzz-nothing" })).toEqual([]);
  });

  it("links every proof row and timeline entry to existing cases, in every language", () => {
    const slugs = new Set(cases.map((c) => c.slug));
    for (const l of LANGS) for (const row of copy[l].proof.rows) for (const s of row.slugs) expect(slugs.has(s)).toBe(true);
    for (const e of experience) for (const s of e.cases ?? []) expect(slugs.has(s)).toBe(true);
    for (const l of LANGS) for (const g of GROUPS) expect(copy[l].groups[g][0]).toBeTruthy();
  });

  it("does not claim an unsupported years-of-experience figure", () => {
    expect(JSON.stringify(copy)).not.toMatch(/18\+/);
  });
});
