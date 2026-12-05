import { strFromU8, unzipSync } from "fflate";
import type { Experience, Localized } from "@/lib/site/site-content";

export type LinkedInDraft = {
  experiences: Experience[];
  notes: string[];
};

const MONTHS: Record<string, number> = {
  jan: 1,
  janeiro: 1,
  january: 1,
  ene: 1,
  enero: 1,
  fev: 2,
  fevereiro: 2,
  feb: 2,
  february: 2,
  febrero: 2,
  mar: 3,
  marco: 3,
  march: 3,
  marzo: 3,
  abr: 4,
  abril: 4,
  apr: 4,
  april: 4,
  mai: 5,
  maio: 5,
  may: 5,
  mayo: 5,
  jun: 6,
  junho: 6,
  june: 6,
  junio: 6,
  jul: 7,
  julho: 7,
  july: 7,
  julio: 7,
  ago: 8,
  agosto: 8,
  aug: 8,
  august: 8,
  set: 9,
  setembro: 9,
  sep: 9,
  sept: 9,
  september: 9,
  septiembre: 9,
  out: 10,
  outubro: 10,
  oct: 10,
  october: 10,
  octubre: 10,
  nov: 11,
  novembro: 11,
  november: 11,
  noviembre: 11,
  dez: 12,
  dezembro: 12,
  dec: 12,
  december: 12,
  dic: 12,
  diciembre: 12,
};

const PT = [
  "jan.",
  "fev.",
  "mar.",
  "abr.",
  "mai.",
  "jun.",
  "jul.",
  "ago.",
  "set.",
  "out.",
  "nov.",
  "dez.",
];
const EN = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];
const ES = [
  "ene.",
  "feb.",
  "mar.",
  "abr.",
  "may.",
  "jun.",
  "jul.",
  "ago.",
  "sep.",
  "oct.",
  "nov.",
  "dic.",
];

const PRESENT = /^(present|atual|actual|current|hoje|now)$/i;
const DATE_TOKEN = String.raw`(?:[A-Za-zÀ-ÿ.]+(?:\s+de)?\s+\d{4}|\d{4}-\d{2}(?:-\d{2})?|\d{1,2}\/\d{4}|\d{4}|present|atual|actual|current|hoje|now)`;
const RANGE = new RegExp(
  String.raw`(${DATE_TOKEN})\s*[-–—]\s*(${DATE_TOKEN})`,
  "i",
);
const EMPLOYMENT =
  /\s+[·•|–-]\s+(full[- ]time|part[- ]time|self[- ]employed|freelance|contract|internship|temporary|tempo integral|meio período|meio periodo|contrato|autônomo|autonomo|estágio|estagio|jornada completa|media jornada|tiempo completo|tiempo parcial)\b.*$/i;
const SECTION_START = /^(experience|experiência|experiencia)$/i;
const SECTION_END =
  /^(education|formação acadêmica|formacao academica|educación|educacion|licenses(?:\s*&\s*certifications)?|licenças(?:\s+e\s+certificados)?|licencias(?:\s+y\s+certificaciones)?|skills|competências|competencias|languages|idiomas|honors(?:\s*&\s*awards)?|projects|projetos|proyectos|recommendations|recomendações|volunteer|voluntariado)$/i;

type Dated = { year: number; month?: number };

function fold(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/\./g, "");
}

function dated(year: number, month?: number): Dated | undefined {
  if (!Number.isInteger(year) || year < 1950 || year > 2100) return undefined;
  if (month === undefined) return { year };
  if (!Number.isInteger(month) || month < 1 || month > 12) return undefined;
  return { year, month };
}

export function parseDateToken(raw: string): Dated | "present" | undefined {
  const value = fold(raw);
  if (!value) return undefined;
  if (PRESENT.test(value)) return "present";
  const iso = /^(\d{4})-(\d{2})(?:-\d{2})?$/.exec(value);
  if (iso?.[1] && iso[2]) return dated(Number(iso[1]), Number(iso[2]));
  if (/^\d{4}$/.test(value)) return dated(Number(value));
  const slash = /^(\d{1,2})\/(\d{4})$/.exec(value);
  if (slash?.[1] && slash[2]) return dated(Number(slash[2]), Number(slash[1]));
  const named = /^([a-z]+)\s+(?:de\s+)?(\d{4})$/.exec(value);
  const monthName = named?.[1];
  const yearText = named?.[2];
  if (monthName && yearText) {
    const month = MONTHS[monthName];
    if (!month) return undefined;
    return dated(Number(yearText), month);
  }
  return undefined;
}

function formatDate(value: Dated, labels: string[]): string {
  if (!value.month) return String(value.year);
  return `${labels[value.month - 1] ?? ""} ${value.year}`.trim();
}

export function formatPeriod(start: Dated, end: Dated | "present"): Localized {
  return {
    pt: `${formatDate(start, PT)} — ${end === "present" ? "Atual" : formatDate(end, PT)}`,
    en: `${formatDate(start, EN)} — ${end === "present" ? "Present" : formatDate(end, EN)}`,
    es: `${formatDate(start, ES)} — ${end === "present" ? "Actual" : formatDate(end, ES)}`,
  };
}

function same(value: string): Localized {
  return { pt: value, en: value, es: value };
}

function periodFromParts(startRaw: string, endRaw: string): Localized {
  const start = startRaw ? parseDateToken(startRaw) : undefined;
  const end = endRaw ? parseDateToken(endRaw) : "present";
  if (start && start !== "present" && end) return formatPeriod(start, end);
  if ((!startRaw || start === "present") && (!endRaw || end === "present")) {
    return { pt: "Atual", en: "Current", es: "Actual" };
  }
  const raw = [startRaw, endRaw].filter(Boolean).join(" — ") || "Atual";
  return same(raw);
}

export function parseCsv(
  text: string,
  delimiter: "," | ";" = detectDelimiter(text),
): string[][] {
  const source = text.replace(/^\uFEFF/, "");
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let quoted = false;
  for (let index = 0; index < source.length; index += 1) {
    const char = source[index] ?? "";
    if (quoted) {
      if (char === '"') {
        if (source[index + 1] === '"') {
          cell += '"';
          index += 1;
        } else quoted = false;
      } else cell += char;
    } else if (char === '"') quoted = true;
    else if (char === delimiter) {
      row.push(cell.trim());
      cell = "";
    } else if (char === "\n") {
      row.push(cell.trim());
      if (row.some((item) => item.length > 0)) rows.push(row);
      row = [];
      cell = "";
    } else if (char !== "\r") cell += char;
  }
  row.push(cell.trim());
  if (row.some((item) => item.length > 0)) rows.push(row);
  return rows;
}

function detectDelimiter(text: string): "," | ";" {
  const first = text.split(/\r?\n/, 1)[0] ?? "";
  const commas = first.match(/,/g)?.length ?? 0;
  const semis = first.match(/;/g)?.length ?? 0;
  return semis > commas ? ";" : ",";
}

function headerKey(value: string): string {
  return fold(value);
}

const COMPANY_HEADERS = [
  "company name",
  "company",
  "organization",
  "empresa",
  "organizacao",
];
const TITLE_HEADERS = ["title", "position", "cargo"];
const DESCRIPTION_HEADERS = ["description", "descricao"];
const LOCATION_HEADERS = ["location", "local", "localizacao"];
const START_HEADERS = ["started on", "start date", "started", "data de inicio"];
const END_HEADERS = ["finished on", "end date", "finished", "data de termino"];

function pick(headers: string[], row: string[], names: string[]): string {
  for (const name of names) {
    const index = headers.indexOf(name);
    if (index >= 0) return row[index]?.trim() ?? "";
  }
  return "";
}

function experienceFromParts(input: {
  role: string;
  company: string;
  description: string;
  location: string;
  start: string;
  end: string;
}): { experience: Experience; missingDescription: boolean } {
  const description = input.description.replace(/\s+\n/g, "\n").trim();
  return {
    missingDescription: description.length === 0,
    experience: {
      role: input.role.trim(),
      company: input.company.trim(),
      period: periodFromParts(input.start.trim(), input.end.trim()),
      place: same(input.location.trim()),
      summary: same(description || input.role.trim()),
    },
  };
}

export function importPositionsCsv(text: string): LinkedInDraft {
  const rows = parseCsv(text);
  const header = rows[0]?.map(headerKey);
  if (!header) throw new Error("O CSV está vazio.");
  const hasCompany = COMPANY_HEADERS.some((name) => header.includes(name));
  const hasTitle = TITLE_HEADERS.some((name) => header.includes(name));
  if (!hasCompany || !hasTitle) {
    throw new Error(
      "Não reconheci as colunas. Use o Positions.csv do LinkedIn, com Company Name e Title.",
    );
  }

  const experiences: Experience[] = [];
  let skipped = 0;
  let missingDescription = 0;
  for (const row of rows.slice(1)) {
    const role = pick(header, row, TITLE_HEADERS);
    const company = pick(header, row, COMPANY_HEADERS);
    if (!role || !company) {
      skipped += 1;
      continue;
    }
    const built = experienceFromParts({
      role,
      company,
      description: pick(header, row, DESCRIPTION_HEADERS),
      location: pick(header, row, LOCATION_HEADERS),
      start: pick(header, row, START_HEADERS),
      end: pick(header, row, END_HEADERS),
    });
    if (built.missingDescription) missingDescription += 1;
    experiences.push(built.experience);
  }
  return finishDraft(experiences, skipped, missingDescription, false);
}

const MAX_POSITIONS_CSV = 2_000_000;

export function importLinkedInZip(data: Uint8Array): LinkedInDraft {
  if (data.byteLength > 30_000_000)
    throw new Error("O ZIP passa de 30 MB. Envie só o Positions.csv.");
  let tooBig = false;
  let files: Record<string, Uint8Array>;
  try {
    files = unzipSync(data, {
      filter(file) {
        if (
          file.name.includes("__MACOSX") ||
          !/positions\.csv$/i.test(file.name)
        )
          return false;
        if (file.originalSize > MAX_POSITIONS_CSV) {
          tooBig = true;
          return false;
        }
        return file.compression === 0 || file.compression === 8;
      },
    });
  } catch {
    throw new Error(
      "Não foi possível ler o ZIP. Exporte os dados de novo ou envie o Positions.csv direto.",
    );
  }
  if (tooBig) throw new Error("O Positions.csv dentro do ZIP é grande demais.");
  const names = Object.keys(files).sort((a, b) => a.length - b.length);
  const name = names[0];
  const bytes = name ? files[name] : undefined;
  if (!name || !bytes)
    throw new Error(
      "O ZIP não contém Positions.csv. Peça o arquivo de experiências no LinkedIn ou envie o CSV direto.",
    );
  return importPositionsCsv(strFromU8(bytes));
}

export type PdfTextItem = { str?: string; transform?: number[] };

export function linesFromPdfItems(items: readonly PdfTextItem[]): string[] {
  const rows: { y: number; parts: { x: number; str: string }[] }[] = [];
  for (const item of items) {
    const str = item.str?.replace(/\s+/g, " ").trim();
    if (!str) continue;
    const x = item.transform?.[4] ?? 0;
    const y = item.transform?.[5] ?? 0;
    let row = rows.find((candidate) => Math.abs(candidate.y - y) < 2);
    if (!row) {
      row = { y, parts: [] };
      rows.push(row);
    }
    row.parts.push({ x, str });
  }
  rows.sort((a, b) => b.y - a.y);
  return rows.map((row) =>
    row.parts
      .sort((a, b) => a.x - b.x)
      .map((part) => part.str)
      .join(" ")
      .replace(/\s+/g, " ")
      .trim(),
  );
}

export function extractExperienceSection(text: string): string {
  const lines = text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0 && !/^page \d+/i.test(line));
  const start = lines.findIndex((line) => SECTION_START.test(line));
  if (start < 0) {
    throw new Error(
      "Não encontrei a seção Experience/Experiência. Salve o perfil no LinkedIn em More → Save to PDF, ou envie o Positions.csv.",
    );
  }
  const rest = lines.slice(start + 1);
  const end = rest.findIndex((line) => SECTION_END.test(line));
  return (end < 0 ? rest : rest.slice(0, end)).join("\n");
}

function isDuration(line: string): boolean {
  return (
    /^\d+\s*(yr|yrs|year|years|mo|mos|month|months|ano|anos|m[eê]s|meses)\b/i.test(
      line,
    ) && line.length < 40
  );
}

function looksLikeLocation(line: string): boolean {
  if (/^[•\-–]/.test(line) || line.length > 90) return false;
  return line.split(/\s+/).length <= 14;
}

function stripEmployment(line: string): string {
  return line.replace(EMPLOYMENT, "").trim();
}

export function parseExperienceLines(lines: string[]): Experience[] {
  const dateIndexes = lines
    .map((line, index) => (RANGE.test(line) ? index : -1))
    .filter((index) => index >= 0);
  return dateIndexes.flatMap((index, position) => {
    const previous = dateIndexes[position - 1] ?? -1;
    const next = dateIndexes[position + 1] ?? lines.length;
    const above: string[] = [];
    for (
      let cursor = index - 1;
      cursor > previous && above.length < 2;
      cursor -= 1
    ) {
      const line = lines[cursor]?.trim() ?? "";
      if (!line || isDuration(line)) continue;
      if (line.length > 140) break;
      above.push(line);
    }
    const closest = above[0] ?? "";
    const farther = above[1] ?? "";
    let role = "";
    let company = "";
    if (EMPLOYMENT.test(closest)) {
      company = stripEmployment(closest);
      role = farther;
    } else if (EMPLOYMENT.test(farther)) {
      company = stripEmployment(farther);
      role = closest;
    } else {
      company = stripEmployment(farther);
      role = closest;
    }
    const match = RANGE.exec(lines[index] ?? "");
    const after = lines
      .slice(index + 1, next)
      .map((line) => line.trim())
      .filter(Boolean);
    let location = "";
    let descriptionStart = 0;
    while (after[descriptionStart] && isDuration(after[descriptionStart] ?? ""))
      descriptionStart += 1;
    if (
      after[descriptionStart] &&
      looksLikeLocation(after[descriptionStart] ?? "")
    ) {
      location = (after[descriptionStart] ?? "")
        .replace(/\s+[·•]\s+.*$/, "")
        .trim();
      descriptionStart += 1;
    }
    const description = after
      .slice(descriptionStart)
      .map((line) => line.replace(/^[•\-–]\s*/, ""))
      .join("\n")
      .trim();
    if (!role && !company) return [];
    return [
      experienceFromParts({
        role: role || company,
        company,
        description,
        location,
        start: match?.[1] ?? "",
        end: match?.[2] ?? "",
      }).experience,
    ];
  });
}

export function importLinkedInProfileText(text: string): LinkedInDraft {
  const lines = extractExperienceSection(text).split("\n");
  const parsed = parseExperienceLines(lines);
  const missingDescription = parsed.filter(
    (item) => item.summary.pt === item.role,
  ).length;
  return finishDraft(parsed, 0, missingDescription, true);
}

function finishDraft(
  experiences: Experience[],
  skipped: number,
  missingDescription: number,
  fromPdf: boolean,
): LinkedInDraft {
  if (experiences.length === 0) {
    throw new Error(
      "Nenhuma experiência encontrada. Confira se o arquivo é o Positions.csv ou o PDF do perfil.",
    );
  }
  const limited = experiences.slice(0, 40);
  const notes = [
    "Os textos foram copiados para português, inglês e espanhol. Revise as traduções antes de salvar.",
  ];
  if (fromPdf)
    notes.push("No PDF, confira se cargo e empresa não vieram invertidos.");
  if (missingDescription > 0)
    notes.push(
      "Algumas experiências vieram sem descrição. O resumo foi preenchido com o cargo para você editar.",
    );
  if (experiences.some((item) => !item.company || !item.place.pt)) {
    notes.push(
      "Complete empresa e local quando o arquivo não trouxer esses campos.",
    );
  }
  if (skipped > 0)
    notes.push(
      `${skipped} ${skipped === 1 ? "linha foi ignorada" : "linhas foram ignoradas"} por não ter cargo e empresa.`,
    );
  if (experiences.length > limited.length)
    notes.push("Só as 40 primeiras experiências foram importadas.");
  return { experiences: limited, notes };
}
