import type { Lang } from "@/lib/i18n";
import raw from "../../../content/site.json";

export const CONTENT_LANGS = [
  "pt",
  "en",
  "es",
] as const satisfies readonly Lang[];

export type Localized = Record<Lang, string>;

export type Area = { name: string; detail: string };

export type Availability = { title: string; lead: string; points: string[] };

export type SocialLink = { name: string; handle: string; href: string };

export type Experience = {
  role: string;
  company: string;
  period: Localized;
  place: Localized;
  summary: Localized;
  cases?: string[];
};

export type Highlight = {
  slug: string;
  title: string;
  summary: Localized;
  org?: string;
};

export type SiteContent = {
  hero: Record<Lang, { role: string; lead: string }>;
  areas: Record<Lang, Area[]>;
  availability: Record<Lang, Availability>;
  stack: string[];
  contact: {
    linkedin: string;
    github: string;
    email: string;
    whatsappNumber: string;
    whatsappDisplay: string;
    socials: SocialLink[];
  };
  experiences: Experience[];
  highlights: Highlight[];
};

export class ContentError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ContentError";
  }
}

type Bag = {
  pt?: unknown;
  en?: unknown;
  es?: unknown;
  role?: unknown;
  lead?: unknown;
  name?: unknown;
  detail?: unknown;
  title?: unknown;
  points?: unknown;
  hero?: unknown;
  areas?: unknown;
  availability?: unknown;
  stack?: unknown;
  contact?: unknown;
  linkedin?: unknown;
  github?: unknown;
  email?: unknown;
  whatsappNumber?: unknown;
  whatsappDisplay?: unknown;
  socials?: unknown;
  experiences?: unknown;
  highlights?: unknown;
  company?: unknown;
  period?: unknown;
  place?: unknown;
  summary?: unknown;
  cases?: unknown;
  slug?: unknown;
  org?: unknown;
  handle?: unknown;
  href?: unknown;
};

function isRecord(value: unknown): value is Bag {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function text(value: unknown, field: string, max: number): string {
  if (typeof value !== "string")
    throw new ContentError(`${field} deve ser texto.`);
  const trimmed = value.trim();
  if (!trimmed) throw new ContentError(`${field} não pode ficar vazio.`);
  if (trimmed.length > max)
    throw new ContentError(`${field} passa de ${max} caracteres.`);
  return trimmed;
}

function at(record: Bag, lang: Lang): unknown {
  if (lang === "pt") return record.pt;
  if (lang === "en") return record.en;
  return record.es;
}

function localized(value: unknown, field: string, max: number): Localized {
  if (!isRecord(value))
    throw new ContentError(`${field} precisa de pt, en e es.`);
  return {
    pt: text(value["pt"], `${field} (pt)`, max),
    en: text(value["en"], `${field} (en)`, max),
    es: text(value["es"], `${field} (es)`, max),
  };
}

function stringList(
  value: unknown,
  field: string,
  maxItems: number,
  maxLen: number,
): string[] {
  if (!Array.isArray(value))
    throw new ContentError(`${field} deve ser uma lista.`);
  if (value.length > maxItems)
    throw new ContentError(`${field} tem itens demais.`);
  return value.map((item, index) =>
    text(item, `${field} ${index + 1}`, maxLen),
  );
}

function httpUrl(value: unknown, field: string): string {
  const urlText = text(value, field, 300);
  let url: URL;
  try {
    url = new URL(urlText);
  } catch {
    throw new ContentError(`${field} precisa ser uma URL http(s).`);
  }
  if (url.protocol !== "https:" && url.protocol !== "http:") {
    throw new ContentError(`${field} precisa ser uma URL http(s).`);
  }
  return urlText;
}

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function slugs(
  value: unknown,
  field: string,
  known?: ReadonlySet<string>,
): string[] {
  if (value === undefined) return [];
  if (!Array.isArray(value))
    throw new ContentError(`${field} deve ser uma lista.`);
  if (value.length > 8) throw new ContentError(`${field} tem itens demais.`);
  const out: string[] = [];
  for (const item of value) {
    const slug = text(item, field, 80);
    if (!SLUG.test(slug))
      throw new ContentError(`Slug inválido em ${field}: ${slug}.`);
    if (known && !known.has(slug))
      throw new ContentError(`O case "${slug}" não existe no portfólio.`);
    if (!out.includes(slug)) out.push(slug);
  }
  return out;
}

export function parseSiteContent(
  input: unknown,
  knownSlugs?: ReadonlySet<string>,
): SiteContent {
  if (!isRecord(input))
    throw new ContentError("O conteúdo do site precisa ser um objeto.");

  const hero = {} as SiteContent["hero"];
  const areas = {} as SiteContent["areas"];
  const availability = {} as SiteContent["availability"];
  if (
    !isRecord(input.hero) ||
    !isRecord(input.areas) ||
    !isRecord(input.availability)
  ) {
    throw new ContentError("Hero, áreas e disponibilidade são obrigatórios.");
  }

  for (const lang of CONTENT_LANGS) {
    const heroLang = at(input.hero, lang);
    if (!isRecord(heroLang))
      throw new ContentError(`Hero (${lang}) está incompleto.`);
    hero[lang] = {
      role: text(heroLang.role, `Cargo do hero (${lang})`, 300),
      lead: text(heroLang.lead, `Texto do hero (${lang})`, 1000),
    };

    const areaList = at(input.areas, lang);
    if (!Array.isArray(areaList))
      throw new ContentError(`Áreas (${lang}) devem ser uma lista.`);
    if (areaList.length > 12)
      throw new ContentError(`Áreas (${lang}) têm itens demais.`);
    areas[lang] = areaList.map((item: unknown, index: number) => {
      if (!isRecord(item))
        throw new ContentError(`Área ${index + 1} (${lang}) está incompleta.`);
      return {
        name: text(item.name, `Nome da área ${index + 1} (${lang})`, 80),
        detail: text(
          item.detail,
          `Descrição da área ${index + 1} (${lang})`,
          400,
        ),
      };
    });

    const remote = at(input.availability, lang);
    if (!isRecord(remote))
      throw new ContentError(`Disponibilidade (${lang}) está incompleta.`);
    availability[lang] = {
      title: text(remote.title, `Título da disponibilidade (${lang})`, 200),
      lead: text(remote.lead, `Texto da disponibilidade (${lang})`, 1000),
      points: stringList(
        remote.points,
        `Ponto da disponibilidade (${lang})`,
        8,
        80,
      ),
    };
  }

  const stack = stringList(input.stack, "Stack", 40, 60);
  if (stack.length === 0)
    throw new ContentError("A stack precisa de pelo menos um item.");

  if (!isRecord(input.contact))
    throw new ContentError("Os links de contato são obrigatórios.");
  const email = text(input.contact.email, "E-mail", 200);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    throw new ContentError("E-mail inválido.");
  const whatsappNumber = text(input.contact.whatsappNumber, "WhatsApp", 20);
  if (!/^\d{8,15}$/.test(whatsappNumber)) {
    throw new ContentError(
      "O número de WhatsApp deve ter só dígitos, com DDI.",
    );
  }
  if (!Array.isArray(input.contact.socials))
    throw new ContentError("As redes sociais devem ser uma lista.");
  if (input.contact.socials.length > 12)
    throw new ContentError("Há redes sociais demais.");
  const socials = input.contact.socials.map((item, index) => {
    if (!isRecord(item))
      throw new ContentError(`Rede social ${index + 1} está incompleta.`);
    return {
      name: text(item.name, `Nome da rede ${index + 1}`, 40),
      handle: text(item.handle, `Usuário da rede ${index + 1}`, 80),
      href: httpUrl(item.href, `Link da rede ${index + 1}`),
    };
  });

  if (!Array.isArray(input.experiences))
    throw new ContentError("A trajetória deve ser uma lista.");
  if (input.experiences.length > 40)
    throw new ContentError("A trajetória tem experiências demais.");
  const experiences = input.experiences.map((item, index) => {
    if (!isRecord(item))
      throw new ContentError(`Experiência ${index + 1} está incompleta.`);
    const n = index + 1;
    const experience: Experience = {
      role: text(item.role, `Cargo da experiência ${n}`, 160),
      company: text(item.company, `Empresa da experiência ${n}`, 160),
      period: localized(item.period, `Período da experiência ${n}`, 80),
      place: localized(item.place, `Local da experiência ${n}`, 160),
      summary: localized(item.summary, `Resumo da experiência ${n}`, 4000),
    };
    const linked = slugs(item.cases, `Cases da experiência ${n}`, knownSlugs);
    if (linked.length > 0) experience.cases = linked;
    return experience;
  });

  if (!Array.isArray(input.highlights))
    throw new ContentError("Os cases em destaque devem ser uma lista.");
  if (input.highlights.length > 24)
    throw new ContentError("Há cases em destaque demais.");
  const seen = new Set<string>();
  const highlights = input.highlights.map((item, index) => {
    if (!isRecord(item))
      throw new ContentError(`Destaque ${index + 1} está incompleto.`);
    const n = index + 1;
    const slug = text(item.slug, `Slug do destaque ${n}`, 80);
    if (!SLUG.test(slug))
      throw new ContentError(`Slug inválido no destaque ${n}.`);
    if (knownSlugs && !knownSlugs.has(slug))
      throw new ContentError(`O case "${slug}" não existe no portfólio.`);
    if (seen.has(slug))
      throw new ContentError(
        `O case "${slug}" está em destaque mais de uma vez.`,
      );
    seen.add(slug);
    const highlight: Highlight = {
      slug,
      title: text(item.title, `Título do destaque ${n}`, 160),
      summary: localized(item.summary, `Resumo do destaque ${n}`, 4000),
    };
    if (item.org !== undefined && item.org !== "")
      highlight.org = text(item.org, `Empresa do destaque ${n}`, 160);
    return highlight;
  });

  return {
    hero,
    areas,
    availability,
    stack,
    contact: {
      linkedin: httpUrl(input.contact.linkedin, "LinkedIn"),
      github: httpUrl(input.contact.github, "GitHub"),
      email,
      whatsappNumber,
      whatsappDisplay: text(
        input.contact.whatsappDisplay,
        "WhatsApp visível",
        40,
      ),
      socials,
    },
    experiences,
    highlights,
  };
}

export function serializeSiteContent(content: SiteContent): string {
  const hero = {} as SiteContent["hero"];
  const areas = {} as SiteContent["areas"];
  const availability = {} as SiteContent["availability"];
  for (const lang of CONTENT_LANGS) {
    hero[lang] = {
      role: content.hero[lang].role,
      lead: content.hero[lang].lead,
    };
    areas[lang] = content.areas[lang].map((item) => ({
      name: item.name,
      detail: item.detail,
    }));
    availability[lang] = {
      title: content.availability[lang].title,
      lead: content.availability[lang].lead,
      points: [...content.availability[lang].points],
    };
  }

  return `${JSON.stringify(
    {
      hero,
      areas,
      availability,
      stack: [...content.stack],
      contact: {
        linkedin: content.contact.linkedin,
        github: content.contact.github,
        email: content.contact.email,
        whatsappNumber: content.contact.whatsappNumber,
        whatsappDisplay: content.contact.whatsappDisplay,
        socials: content.contact.socials.map((item) => ({
          name: item.name,
          handle: item.handle,
          href: item.href,
        })),
      },
      experiences: content.experiences.map((item) => {
        const row: Record<string, unknown> = {
          role: item.role,
          company: item.company,
          period: item.period,
          place: item.place,
          summary: item.summary,
        };
        if (item.cases && item.cases.length > 0) row["cases"] = item.cases;
        return row;
      }),
      highlights: content.highlights.map((item) => {
        const row: Record<string, unknown> = {
          slug: item.slug,
          title: item.title,
        };
        if (item.org) row["org"] = item.org;
        row["summary"] = item.summary;
        return row;
      }),
    },
    null,
    2,
  )}\n`;
}

export const siteContent: SiteContent = parseSiteContent(raw);
