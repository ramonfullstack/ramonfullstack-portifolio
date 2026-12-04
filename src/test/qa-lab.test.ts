import { describe, expect, it } from "vitest";
import { external } from "@/components/site/SiteChrome";
import { LANGS } from "@/lib/i18n";
import { cases, filterCases, getCase } from "@/lib/site/cases";
import { QA_PRODUCTION_LAB_DEPLOYED, QA_PRODUCTION_LAB_URL } from "@/lib/site/contact";

describe("QA Production Lab entry", () => {
  it("uses the exact published console URL and detects deployment", () => {
    expect(QA_PRODUCTION_LAB_URL).toBe("https://agentic-ai-production-lab.vercel.app/");
    expect(QA_PRODUCTION_LAB_DEPLOYED).toBe(true);
  });

  it("keeps exactly one existing lab with published-demo status and the configured link", () => {
    const entries = cases.filter((c) => c.slug === "qa-production-lab");
    expect(entries).toHaveLength(1);
    expect(entries[0]?.group).toBe("labs");
    expect(entries[0]?.status).toBe("live");
    expect(entries[0]?.live).toBe(QA_PRODUCTION_LAB_URL);
  });

  it("remains discoverable through the existing project filters in all three languages", () => {
    for (const lang of LANGS) {
      const results = filterCases(lang, { group: "labs", domain: "reliability", stack: "RAG", q: "QA Production Lab" });
      expect(results.map((c) => c.slug)).toEqual(["qa-production-lab"]);
      expect(results[0]?.status).toBe("live");
    }
  });

  const disclosures = {
    pt: ["API desconectada", "baselines determinísticos", "retrieval lexical via dev adapter", "nenhum provedor LLM configurado", "Não se afirma"],
    en: ["API disconnected", "deterministic baselines", "lexical retrieval through a dev adapter", "no LLM provider configured", "No operational backend"],
    es: ["API desconectada", "baselines deterministas", "recuperación léxica mediante un dev adapter", "ningún proveedor LLM configurado", "No se afirma"],
  };

  for (const lang of LANGS) {
    it(`discloses disconnected API and deterministic-only demo limits in ${lang}`, () => {
      const caveat = getCase("qa-production-lab")?.caveat?.[lang];
      expect(caveat).toBeDefined();
      for (const fact of disclosures[lang]) expect(caveat).toContain(fact);
      expect(caveat).not.toMatch(/placeholder|deploy pendente|deployment pending|despliegue pendiente/i);
    });
  }

  it("opens the console in a new tab with a safe rel", () => {
    expect(external.target).toBe("_blank");
    expect(external.rel).toContain("noreferrer");
  });
});
