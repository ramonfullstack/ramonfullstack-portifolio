import { readFileSync } from "node:fs";
import { join } from "node:path";
import { strToU8, zipSync } from "fflate";
import { describe, expect, it } from "vitest";
import {
  importLinkedInProfileText,
  importLinkedInZip,
  importPositionsCsv,
  linesFromPdfItems,
  parseDateToken,
} from "@/lib/linkedin/parse";

const csv = readFileSync(
  join(process.cwd(), "src/test/fixtures/Positions.csv"),
  "utf8",
);

describe("LinkedIn export import", () => {
  it("parses Positions.csv, including a blank end date and a multiline description", () => {
    const draft = importPositionsCsv(csv);
    expect(draft.experiences.map((item) => item.company)).toEqual([
      "DGT — Tecnologias e Soluções",
      "Amaris Consulting",
      "Magalu",
    ]);
    expect(draft.experiences[0]?.role).toBe("Technical Lead");
    expect(draft.experiences[0]?.period).toEqual({
      pt: "abr. 2026 — set. 2026",
      en: "Apr 2026 — Sep 2026",
      es: "abr. 2026 — sep. 2026",
    });
    expect(draft.experiences[0]?.place.pt).toBe("Estância Velha, RS");
    expect(draft.experiences[1]?.period.en).toBe("Feb 2025 — Present");
    expect(draft.experiences[2]?.summary.pt).toContain("Segunda linha");
    expect(draft.notes[0]).toMatch(/português, inglês e espanhol/);
  });

  it("reads Positions.csv from inside a LinkedIn export ZIP", () => {
    const file = (text: string) => Uint8Array.from(strToU8(text));
    const zipped = zipSync({
      "LinkedIn Data/Positions.csv": file(csv),
      "Profile.csv": file("ignore"),
    });
    const draft = importLinkedInZip(zipped);
    expect(draft.experiences[0]?.company).toBe("DGT — Tecnologias e Soluções");
  });

  it("parses a profile PDF's text, including Portuguese dates and the employment-type layout", () => {
    const companyFirst = importLinkedInProfileText(`
Experience
DGT — Tecnologias e Soluções
Technical Lead
Apr 2026 - Sep 2026 · 6 mos
Estância Velha, RS · Remote
Liderança técnica.
Education
Computer Science
`);
    expect(companyFirst.experiences[0]).toMatchObject({
      company: "DGT — Tecnologias e Soluções",
      role: "Technical Lead",
      period: { pt: "abr. 2026 — set. 2026" },
      place: { en: "Estância Velha, RS" },
    });

    const titleFirst = importLinkedInProfileText(`
Experiência
Technical Lead
DGT — Tecnologias e Soluções · Full-time
abr de 2026 - atual
São Paulo
Texto do cargo.
Formação acadêmica
ADS
`);
    expect(titleFirst.experiences[0]).toMatchObject({
      role: "Technical Lead",
      company: "DGT — Tecnologias e Soluções",
      period: { pt: "abr. 2026 — Atual", en: "Apr 2026 — Present" },
    });
  });

  it("groups PDF text items into visual lines", () => {
    const lines = linesFromPdfItems([
      { str: "Experience", transform: [1, 0, 0, 1, 72, 700] },
      { str: "Technical", transform: [1, 0, 0, 1, 72, 680] },
      { str: "Lead", transform: [1, 0, 0, 1, 130, 680] },
    ]);
    expect(lines).toEqual(["Experience", "Technical Lead"]);
  });

  it("understands ISO dates", () => {
    expect(parseDateToken("2026-04")).toEqual({ year: 2026, month: 4 });
    const draft = importPositionsCsv(
      "Company Name,Title,Started On,Finished On\nAcme,Engineer,2024-01,2024-06\n",
    );
    expect(draft.experiences[0]?.period.en).toBe("Jan 2024 — Jun 2024");
  });
});
