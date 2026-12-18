import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { highlightedCases } from "@/lib/site/cases";
import { githubHandle } from "@/lib/site/contact";
import { experience } from "@/lib/site/content";
import { copy } from "@/lib/site/copy";
import {
  parseSiteContent,
  serializeSiteContent,
  siteContent,
} from "@/lib/site/site-content";

describe("site content", () => {
  it("round-trips the committed JSON", () => {
    const file = readFileSync(join(process.cwd(), "content/site.json"), "utf8");
    expect(serializeSiteContent(siteContent)).toBe(file);
    expect(serializeSiteContent(parseSiteContent(JSON.parse(file)))).toBe(file);
  });

  it("keeps DGT as the latest role and removes Pantheon, ExxonMobil and Houston", () => {
    expect(experience[0]).toMatchObject({
      role: "Technical Lead",
      company: "DGT — Tecnologias e Soluções",
      period: {
        pt: "abr. 2026 — set. 2026",
        en: "Apr 2026 — Sep 2026",
        es: "abr. 2026 — sep. 2026",
      },
    });
    expect(highlightedCases().map((item) => item.slug)).toEqual([
      "dgt-rag-mcp",
      "magalu-sre",
      "ecommerce-microservices",
      "almina-data-pipeline",
      "ramontraining",
    ]);
    const blob = JSON.stringify(siteContent) + JSON.stringify(copy);
    expect(blob).not.toMatch(/pantheon|exxon|houston/i);
    expect(experience.some((item) => item.period.pt === "Atual")).toBe(false);
  });

  it("keeps the public hero, stack and contact values", () => {
    expect(copy.pt.hero.role).toBe(
      "Senior Software Engineer — Backend & Full Stack — Technical Leadership",
    );
    expect(copy.pt.focus.items[0]).toEqual([
      "Arquitetura",
      "Fronteiras, contratos e evolução de sistemas.",
    ]);
    expect(copy.en.remote.title).toBe("Open to fully remote opportunities.");
    expect(siteContent.stack[0]).toBe("Go");
    expect(githubHandle()).toBe("@ramonfullstack");
    expect(siteContent.contact.email).toBe("ramonss.bque@gmail.com");
  });
});
