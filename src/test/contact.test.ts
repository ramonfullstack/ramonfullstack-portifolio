import { describe, expect, it } from "vitest";
import { whatsappHref } from "@/lib/site/contact";

describe("WhatsApp CTA", () => {
  it("points to the owner's number with an encoded, prefilled message per language", () => {
    for (const lang of ["pt", "en", "es"] as const) {
      const url = new URL(whatsappHref(lang));
      expect(url.origin + url.pathname).toBe("https://wa.me/5563981526117");
      expect(url.searchParams.get("text")).toMatch(/Ramon/);
    }
    expect(whatsappHref("pt")).not.toContain(" ");
  });
});

import { labs } from "@/lib/labs/data";
import { getLabs } from "@/lib/labs/localized";

describe("Localized labs", () => {
  it("keeps the same five labs, in order, in every language", () => {
    for (const lang of ["en", "es"] as const) {
      const list = getLabs(lang);
      expect(list.map((l) => l.slug)).toEqual(labs.map((l) => l.slug));
      list.forEach((lab, i) => expect(lab.interview.length).toBe(labs[i]?.interview.length));
    }
  });
});
