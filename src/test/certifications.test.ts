import { describe, expect, it } from "vitest";
import { LANGS } from "@/lib/i18n";
import { certCopy, certifications, isEarned } from "@/lib/site/certifications";

describe("Cloud certifications roadmap", () => {
  it("lists the 9 planned AWS, Azure and GCP certifications with unique ids", () => {
    expect(certifications).toHaveLength(9);
    expect(new Set(certifications.map((c) => c.id)).size).toBe(9);
    expect(certifications.filter((c) => c.provider === "aws")).toHaveLength(3);
    expect(certifications.filter((c) => c.provider === "azure")).toHaveLength(
      4,
    );
    expect(certifications.filter((c) => c.provider === "gcp")).toHaveLength(2);
  });

  it("never presents an unearned certification as obtained", () => {
    for (const c of certifications) {
      expect(c.status).toBe("in_progress");
      expect(c.credlyUrl).toBeUndefined();
      expect(c.credentialId).toBeUndefined();
      expect(c.targetDate).toBeUndefined();
      expect(isEarned(c)).toBe(false);
    }
  });

  it("requires a verification link before counting a certification as earned", () => {
    const base = certifications[0]!;
    expect(isEarned({ ...base, status: "certified" })).toBe(false);
    expect(
      isEarned({
        ...base,
        status: "certified",
        credlyUrl: "https://www.credly.com/badges/x",
      }),
    ).toBe(true);
  });

  it("has the in-preparation label and progress text in PT, EN and ES", () => {
    expect(certCopy.pt.inProgress).toBe("Em preparação");
    expect(certCopy.en.inProgress).toBe("In preparation");
    expect(certCopy.es.inProgress).toBe("En preparación");
    for (const l of LANGS) expect(certCopy[l].progress(0, 9)).toMatch(/0.*9/);
  });
});
