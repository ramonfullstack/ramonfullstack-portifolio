import type { Lang } from "@/lib/i18n";
import { labs, type LabProject } from "./data";
import { labsEn } from "./data.en";
import { labsEs } from "./data.es";

const byLang: Record<Lang, LabProject[]> = { pt: labs, en: labsEn, es: labsEs };

export function getLabs(lang: Lang): LabProject[] {
  return byLang[lang];
}

export function getLocalizedLab(lang: Lang, slug: string): LabProject | undefined {
  return byLang[lang].find((lab) => lab.slug === slug);
}
