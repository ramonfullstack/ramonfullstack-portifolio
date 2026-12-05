import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import type { Lang } from "@/lib/i18n";
import {
  CONTENT_LANGS,
  ContentError,
  parseSiteContent,
  type Experience,
  type Highlight,
  type SiteContent,
} from "@/lib/site/site-content";
import { cases } from "@/lib/site/cases";
import { extractPdfText } from "@/lib/linkedin/pdf";
import {
  importLinkedInProfileText,
  importLinkedInZip,
  importPositionsCsv,
  type LinkedInDraft,
} from "@/lib/linkedin/parse";

type Phase = "loading" | "login" | "editor";
type SaveBody = {
  ok?: boolean;
  error?: string;
  mode?: "github" | "file";
  unchanged?: boolean;
  commitUrl?: string;
};

const inputCls =
  "mt-1 w-full rounded-md border border-border bg-background px-3 py-2 text-base text-foreground outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const primaryBtn =
  "inline-flex min-h-11 items-center justify-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90 disabled:opacity-60";
const ghostBtn =
  "inline-flex min-h-11 items-center justify-center rounded-full border border-border px-4 text-sm transition hover:border-primary disabled:opacity-60";

const LANG_LABEL: Record<Lang, string> = { pt: "PT", en: "EN", es: "ES" };

export function AdminApp() {
  const [phase, setPhase] = useState<Phase>("loading");
  const [password, setPassword] = useState("");
  const [content, setContent] = useState<SiteContent | null>(null);
  const [lang, setLang] = useState<Lang>("pt");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [draft, setDraft] = useState<LinkedInDraft | null>(null);

  useEffect(() => {
    void fetch("/api/admin/session")
      .then(
        (response) => response.json() as Promise<{ authenticated?: boolean }>,
      )
      .then(async (body) => {
        if (!body.authenticated) {
          setPhase("login");
          return;
        }
        await loadContent();
      })
      .catch(() => setPhase("login"));
  }, []);

  useEffect(() => {
    if (!dirty) return;
    const onLeave = (event: BeforeUnloadEvent) => {
      event.preventDefault();
    };
    window.addEventListener("beforeunload", onLeave);
    return () => window.removeEventListener("beforeunload", onLeave);
  }, [dirty]);

  async function loadContent() {
    const response = await fetch("/api/admin/content");
    if (response.status === 401) {
      setPhase("login");
      return;
    }
    const body = (await response.json()) as {
      content?: SiteContent;
      error?: string;
    };
    if (!response.ok || !body.content) {
      setMessage(body.error ?? "Não foi possível carregar o conteúdo.");
      setPhase("login");
      return;
    }
    setContent(body.content);
    setDirty(false);
    setPhase("editor");
  }

  async function login(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const body = (await response.json()) as { error?: string };
      if (!response.ok) {
        setMessage(body.error ?? "Não foi possível entrar.");
        return;
      }
      setPassword("");
      await loadContent();
    } catch {
      setMessage("Não foi possível entrar.");
    } finally {
      setBusy(false);
    }
  }

  function edit(recipe: (current: SiteContent) => SiteContent) {
    setContent((current) => (current ? recipe(current) : current));
    setDirty(true);
    setMessage("");
  }

  async function save() {
    if (!content) return;
    setBusy(true);
    setMessage("");
    try {
      parseSiteContent(content, new Set(cases.map((item) => item.slug)));
    } catch (error) {
      setMessage(
        error instanceof ContentError ? error.message : "Conteúdo inválido.",
      );
      setBusy(false);
      return;
    }
    try {
      const response = await fetch("/api/admin/content", {
        method: "PUT",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(content),
      });
      const body = (await response.json()) as SaveBody;
      if (response.status === 401) {
        setPhase("login");
        setMessage("Faça login de novo.");
        return;
      }
      if (!response.ok) {
        setMessage(body.error ?? "Não foi possível salvar.");
        return;
      }
      setDirty(false);
      if (body.unchanged)
        setMessage("Nada mudou em relação ao que já está publicado.");
      else if (body.mode === "github") {
        setMessage(
          body.commitUrl
            ? `Publicado no GitHub. A Vercel gera um deploy novo e o site ao vivo atualiza quando ele termina. Commit: ${body.commitUrl}`
            : "Publicado no GitHub. A Vercel gera um deploy novo e o site ao vivo atualiza quando ele termina.",
        );
      } else
        setMessage(
          "Salvo em content/site.json neste ambiente. Recarregue o site público para ver a mudança.",
        );
    } catch {
      setMessage("Não foi possível salvar.");
    } finally {
      setBusy(false);
    }
  }

  async function logout() {
    if (dirty && !window.confirm("Há alterações não salvas. Sair mesmo assim?"))
      return;
    await fetch("/api/admin/logout", { method: "POST" });
    setContent(null);
    setDraft(null);
    setDirty(false);
    setPhase("login");
  }

  async function onLinkedInFile(file: File | undefined) {
    if (!file) return;
    setBusy(true);
    setMessage("");
    try {
      const name = file.name.toLowerCase();
      let next: LinkedInDraft;
      if (name.endsWith(".pdf") || file.type === "application/pdf") {
        next = importLinkedInProfileText(
          await extractPdfText(await file.arrayBuffer()),
        );
      } else if (name.endsWith(".zip") || file.type === "application/zip") {
        next = importLinkedInZip(new Uint8Array(await file.arrayBuffer()));
      } else {
        next = importPositionsCsv(await file.text());
      }
      setDraft(next);
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Não foi possível ler o arquivo do LinkedIn.",
      );
    } finally {
      setBusy(false);
    }
  }

  function applyDraft() {
    if (!draft || !content) return;
    const imported = draft.experiences.map((item) => {
      const previous =
        content.experiences.find(
          (current) =>
            current.company.trim().toLowerCase() ===
              item.company.trim().toLowerCase() &&
            current.role.trim().toLowerCase() ===
              item.role.trim().toLowerCase(),
        ) ??
        content.experiences.find(
          (current) =>
            current.company.trim().toLowerCase() ===
            item.company.trim().toLowerCase(),
        );
      if (previous?.cases?.length) return { ...item, cases: previous.cases };
      return item;
    });
    edit((current) => ({ ...current, experiences: imported }));
    setDraft(null);
    setMessage(
      "Prévia aplicada na trajetória. Nada foi publicado — clique em Salvar.",
    );
  }

  if (phase === "loading") {
    return (
      <p className="px-6 py-16 text-sm text-muted-foreground">Carregando…</p>
    );
  }

  if (phase === "login" || !content) {
    return (
      <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-4 py-16">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
          Ramon Santos
        </p>
        <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight">
          Área do administrador
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Entre com a senha para editar o conteúdo do site.
        </p>
        <form
          onSubmit={(event) => void login(event)}
          className="mt-8 grid gap-4"
        >
          <label className="block">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
              Senha
            </span>
            <input
              className={inputCls}
              type="password"
              name="password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </label>
          {message && <p className="text-sm text-destructive">{message}</p>}
          <button className={primaryBtn} type="submit" disabled={busy}>
            {busy ? "Entrando…" : "Entrar"}
          </button>
        </form>
        <a
          href="/"
          className="mt-8 text-sm text-muted-foreground underline decoration-border underline-offset-4"
        >
          Voltar ao site
        </a>
      </main>
    );
  }

  const active = content;

  return (
    <div className="min-h-screen pb-28">
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-3xl flex-col gap-4 px-4 py-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
              Admin
            </p>
            <h1 className="font-display text-3xl font-extrabold tracking-tight">
              Conteúdo do site
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
              Salvar publica{" "}
              <span className="font-mono text-xs">content/site.json</span>. Na
              Vercel, isso vira um commit e um deploy novo.
            </p>
          </div>
          <a
            href="/"
            className="text-sm underline decoration-border underline-offset-4"
          >
            Ver o site
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4">
        <div className="flex flex-wrap items-center gap-2 border-b border-border py-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
            Idioma dos textos
          </span>
          {CONTENT_LANGS.map((code) => (
            <button
              key={code}
              type="button"
              aria-pressed={lang === code}
              onClick={() => setLang(code)}
              className={`min-h-11 rounded-full px-4 text-sm ${lang === code ? "bg-primary text-primary-foreground" : "border border-border"}`}
            >
              {LANG_LABEL[code]}
            </button>
          ))}
        </div>
        <p className="py-3 text-sm text-muted-foreground">
          Cargo, empresa, stack, links e a ordem valem para todos os idiomas.
          Hero, áreas, disponibilidade, período, local e resumo seguem o idioma
          selecionado.
        </p>
        {message && <p className="mb-4 text-sm text-primary">{message}</p>}

        <Section title="Texto do hero">
          <Field
            label="Linha de cargo"
            value={active.hero[lang].role}
            onChange={(value) =>
              edit((current) => ({
                ...current,
                hero: {
                  ...current.hero,
                  [lang]: { ...current.hero[lang], role: value },
                },
              }))
            }
          />
          <Field
            label="Texto de abertura"
            multiline
            value={active.hero[lang].lead}
            onChange={(value) =>
              edit((current) => ({
                ...current,
                hero: {
                  ...current.hero,
                  [lang]: { ...current.hero[lang], lead: value },
                },
              }))
            }
          />
          <p className="text-sm text-muted-foreground">
            O nome Ramon Santos faz parte do layout e não é editável aqui.
          </p>
        </Section>

        <Section title="Áreas de atuação">
          {active.areas[lang].map((area, index) => (
            <div
              key={`${lang}-${index}`}
              className="grid gap-3 border-b border-border pb-4"
            >
              <Field
                label={`Área ${index + 1}`}
                value={area.name}
                onChange={(value) =>
                  edit((current) =>
                    updateArea(current, lang, index, { name: value }),
                  )
                }
              />
              <Field
                label="Descrição"
                value={area.detail}
                onChange={(value) =>
                  edit((current) =>
                    updateArea(current, lang, index, { detail: value }),
                  )
                }
              />
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  className={ghostBtn}
                  onClick={() =>
                    edit((current) => ({
                      ...current,
                      areas: moveRecord(current.areas, index, -1),
                    }))
                  }
                >
                  Subir
                </button>
                <button
                  type="button"
                  className={ghostBtn}
                  onClick={() =>
                    edit((current) => ({
                      ...current,
                      areas: moveRecord(current.areas, index, 1),
                    }))
                  }
                >
                  Descer
                </button>
                <button
                  type="button"
                  className={ghostBtn}
                  onClick={() =>
                    edit((current) => ({
                      ...current,
                      areas: removeAt(current.areas, index),
                    }))
                  }
                >
                  Remover
                </button>
              </div>
            </div>
          ))}
          <button
            type="button"
            className={ghostBtn}
            onClick={() =>
              edit((current) => ({
                ...current,
                areas: appendArea(current.areas),
              }))
            }
          >
            Adicionar área
          </button>
        </Section>

        <Section title="Disponibilidade">
          <Field
            label="Título"
            value={active.availability[lang].title}
            onChange={(value) =>
              edit((current) =>
                updateAvailability(current, lang, { title: value }),
              )
            }
          />
          <Field
            label="Texto"
            multiline
            value={active.availability[lang].lead}
            onChange={(value) =>
              edit((current) =>
                updateAvailability(current, lang, { lead: value }),
              )
            }
          />
          {active.availability[lang].points.map((point, index) => (
            <div
              key={`${lang}-point-${index}`}
              className="flex flex-col gap-2 sm:flex-row"
            >
              <label className="block min-w-0 flex-1">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                  Ponto {index + 1}
                </span>
                <input
                  className={inputCls}
                  value={point}
                  onChange={(event) =>
                    edit((current) =>
                      updatePoint(current, lang, index, event.target.value),
                    )
                  }
                />
              </label>
              <button
                type="button"
                className={`${ghostBtn} sm:self-end`}
                onClick={() =>
                  edit((current) => ({
                    ...current,
                    availability: removePoint(current.availability, index),
                  }))
                }
              >
                Remover
              </button>
            </div>
          ))}
          <button
            type="button"
            className={ghostBtn}
            onClick={() =>
              edit((current) => ({
                ...current,
                availability: addPoint(current.availability),
              }))
            }
          >
            Adicionar ponto
          </button>
        </Section>

        <Section title="Stack">
          {active.stack.map((item, index) => (
            <div
              key={`stack-${index}`}
              className="flex flex-col gap-2 sm:flex-row sm:items-center"
            >
              <input
                className={`${inputCls} mt-0`}
                value={item}
                onChange={(event) =>
                  edit((current) => ({
                    ...current,
                    stack: current.stack.map((entry, entryIndex) =>
                      entryIndex === index ? event.target.value : entry,
                    ),
                  }))
                }
              />
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  className={ghostBtn}
                  onClick={() =>
                    edit((current) => ({
                      ...current,
                      stack: move(current.stack, index, -1),
                    }))
                  }
                >
                  Subir
                </button>
                <button
                  type="button"
                  className={ghostBtn}
                  onClick={() =>
                    edit((current) => ({
                      ...current,
                      stack: move(current.stack, index, 1),
                    }))
                  }
                >
                  Descer
                </button>
                <button
                  type="button"
                  className={ghostBtn}
                  onClick={() =>
                    edit((current) => ({
                      ...current,
                      stack: current.stack.filter(
                        (_, entryIndex) => entryIndex !== index,
                      ),
                    }))
                  }
                >
                  Remover
                </button>
              </div>
            </div>
          ))}
          <button
            type="button"
            className={ghostBtn}
            onClick={() =>
              edit((current) => ({ ...current, stack: [...current.stack, ""] }))
            }
          >
            Adicionar tecnologia
          </button>
        </Section>

        <Section title="Trajetória">
          <div className="rounded-md border border-border p-4">
            <h3 className="font-display text-xl font-bold">
              Atualizar com LinkedIn
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              A API do LinkedIn não libera a leitura do perfil para contas
              pessoais. Envie o ZIP ou o Positions.csv de “Obter uma cópia dos
              seus dados”, ou o PDF do perfil (More → Save to PDF). Nada é
              publicado até você confirmar a prévia e clicar em Salvar.
            </p>
            <input
              className="mt-4 block w-full text-sm"
              type="file"
              accept=".csv,.zip,.pdf,text/csv,application/zip,application/pdf"
              onChange={(event) => {
                const file = event.target.files?.[0];
                event.target.value = "";
                void onLinkedInFile(file);
              }}
            />
          </div>
          {draft && (
            <div className="grid gap-4 rounded-md border border-primary/40 p-4">
              <h3 className="font-display text-xl font-bold">
                Prévia da importação
              </h3>
              {draft.notes.map((note) => (
                <p key={note} className="text-sm text-muted-foreground">
                  {note}
                </p>
              ))}
              {draft.experiences.map((item, index) => (
                <div
                  key={`draft-${index}`}
                  className="grid gap-3 border-t border-border pt-4"
                >
                  <Field
                    label="Cargo"
                    value={item.role}
                    onChange={(value) =>
                      setDraft(updateDraft(draft, index, { role: value }))
                    }
                  />
                  <Field
                    label="Empresa"
                    value={item.company}
                    onChange={(value) =>
                      setDraft(updateDraft(draft, index, { company: value }))
                    }
                  />
                  <Field
                    label={`Período (${LANG_LABEL[lang]})`}
                    value={item.period[lang]}
                    onChange={(value) =>
                      setDraft(
                        updateDraftLocalized(
                          draft,
                          index,
                          "period",
                          lang,
                          value,
                        ),
                      )
                    }
                  />
                  <Field
                    label={`Local (${LANG_LABEL[lang]})`}
                    value={item.place[lang]}
                    onChange={(value) =>
                      setDraft(
                        updateDraftLocalized(
                          draft,
                          index,
                          "place",
                          lang,
                          value,
                        ),
                      )
                    }
                  />
                  <Field
                    label={`Resumo (${LANG_LABEL[lang]})`}
                    multiline
                    value={item.summary[lang]}
                    onChange={(value) =>
                      setDraft(
                        updateDraftLocalized(
                          draft,
                          index,
                          "summary",
                          lang,
                          value,
                        ),
                      )
                    }
                  />
                  <button
                    type="button"
                    className={ghostBtn}
                    onClick={() => setDraft(copyPortuguese(draft, index))}
                  >
                    Copiar português para EN e ES
                  </button>
                  <button
                    type="button"
                    className={ghostBtn}
                    onClick={() =>
                      setDraft({
                        ...draft,
                        experiences: draft.experiences.filter(
                          (_, entryIndex) => entryIndex !== index,
                        ),
                      })
                    }
                  >
                    Tirar da prévia
                  </button>
                </div>
              ))}
              <div className="flex flex-col gap-2 sm:flex-row">
                <button
                  type="button"
                  className={primaryBtn}
                  onClick={applyDraft}
                >
                  Aplicar na trajetória
                </button>
                <button
                  type="button"
                  className={ghostBtn}
                  onClick={() => setDraft(null)}
                >
                  Descartar prévia
                </button>
              </div>
            </div>
          )}

          {active.experiences.map((item, index) => (
            <article
              key={`exp-${index}`}
              className="grid gap-3 border-b border-border pb-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-xl font-bold">
                  {item.company || "Nova experiência"}
                </h3>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    className={ghostBtn}
                    onClick={() =>
                      edit((current) => ({
                        ...current,
                        experiences: move(current.experiences, index, -1),
                      }))
                    }
                  >
                    Subir
                  </button>
                  <button
                    type="button"
                    className={ghostBtn}
                    onClick={() =>
                      edit((current) => ({
                        ...current,
                        experiences: move(current.experiences, index, 1),
                      }))
                    }
                  >
                    Descer
                  </button>
                  <button
                    type="button"
                    className={ghostBtn}
                    onClick={() => {
                      if (
                        window.confirm(
                          "Remover esta experiência da trajetória?",
                        )
                      ) {
                        edit((current) => ({
                          ...current,
                          experiences: current.experiences.filter(
                            (_, entryIndex) => entryIndex !== index,
                          ),
                        }));
                      }
                    }}
                  >
                    Remover
                  </button>
                </div>
              </div>
              <Field
                label="Cargo"
                value={item.role}
                onChange={(value) =>
                  edit((current) =>
                    updateExperience(current, index, { role: value }),
                  )
                }
              />
              <Field
                label="Empresa"
                value={item.company}
                onChange={(value) =>
                  edit((current) =>
                    updateExperience(current, index, { company: value }),
                  )
                }
              />
              <Field
                label={`Período (${LANG_LABEL[lang]})`}
                value={item.period[lang]}
                onChange={(value) =>
                  edit((current) =>
                    updateExperienceText(current, index, "period", lang, value),
                  )
                }
              />
              <Field
                label={`Local (${LANG_LABEL[lang]})`}
                value={item.place[lang]}
                onChange={(value) =>
                  edit((current) =>
                    updateExperienceText(current, index, "place", lang, value),
                  )
                }
              />
              <Field
                label={`Resumo (${LANG_LABEL[lang]})`}
                multiline
                value={item.summary[lang]}
                onChange={(value) =>
                  edit((current) =>
                    updateExperienceText(
                      current,
                      index,
                      "summary",
                      lang,
                      value,
                    ),
                  )
                }
              />
              <Field
                label="Cases relacionados (slugs, separados por vírgula)"
                value={(item.cases ?? []).join(", ")}
                onChange={(value) =>
                  edit((current) =>
                    updateExperience(current, index, {
                      cases: value
                        .split(",")
                        .map((slug) => slug.trim())
                        .filter(Boolean),
                    }),
                  )
                }
              />
            </article>
          ))}
          <button
            type="button"
            className={ghostBtn}
            onClick={() =>
              edit((current) => ({
                ...current,
                experiences: [...current.experiences, emptyExperience()],
              }))
            }
          >
            Adicionar experiência
          </button>
        </Section>

        <Section title="Cases em destaque">
          <p className="text-sm text-muted-foreground">
            Aparecem na página inicial nesta ordem. Remover daqui não apaga o
            case do portfólio. Título e resumo também atualizam a página do
            case.
          </p>
          {active.highlights.map((item, index) => (
            <article
              key={item.slug}
              className="grid gap-3 border-b border-border pb-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-xl font-bold">{item.title}</h3>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    className={ghostBtn}
                    onClick={() =>
                      edit((current) => ({
                        ...current,
                        highlights: move(current.highlights, index, -1),
                      }))
                    }
                  >
                    Subir
                  </button>
                  <button
                    type="button"
                    className={ghostBtn}
                    onClick={() =>
                      edit((current) => ({
                        ...current,
                        highlights: move(current.highlights, index, 1),
                      }))
                    }
                  >
                    Descer
                  </button>
                  <button
                    type="button"
                    className={ghostBtn}
                    onClick={() =>
                      edit((current) => ({
                        ...current,
                        highlights: current.highlights.filter(
                          (_, entryIndex) => entryIndex !== index,
                        ),
                      }))
                    }
                  >
                    Tirar do destaque
                  </button>
                </div>
              </div>
              <p className="font-mono text-xs text-muted-foreground">
                {item.slug}
              </p>
              <Field
                label="Título"
                value={item.title}
                onChange={(value) =>
                  edit((current) =>
                    updateHighlight(current, index, { title: value }),
                  )
                }
              />
              <Field
                label="Empresa"
                value={item.org ?? ""}
                onChange={(value) =>
                  edit((current) => setHighlightOrg(current, index, value))
                }
              />
              <Field
                label={`Resumo (${LANG_LABEL[lang]})`}
                multiline
                value={item.summary[lang]}
                onChange={(value) =>
                  edit((current) =>
                    updateHighlightText(current, index, lang, value),
                  )
                }
              />
            </article>
          ))}
          <label className="block">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
              Adicionar case existente
            </span>
            <select
              className={inputCls}
              value=""
              onChange={(event) => {
                const slug = event.target.value;
                if (slug) edit((current) => addHighlight(current, slug));
              }}
            >
              <option value="">Escolher…</option>
              {cases
                .filter(
                  (item) =>
                    !active.highlights.some(
                      (highlight) => highlight.slug === item.slug,
                    ),
                )
                .map((item) => (
                  <option key={item.slug} value={item.slug}>
                    {item.title}
                  </option>
                ))}
            </select>
          </label>
        </Section>

        <Section title="Contato">
          <Field
            label="LinkedIn"
            value={active.contact.linkedin}
            onChange={(value) =>
              edit((current) => updateContact(current, { linkedin: value }))
            }
          />
          <Field
            label="GitHub"
            value={active.contact.github}
            onChange={(value) =>
              edit((current) => updateContact(current, { github: value }))
            }
          />
          <Field
            label="E-mail"
            value={active.contact.email}
            onChange={(value) =>
              edit((current) => updateContact(current, { email: value }))
            }
          />
          <Field
            label="WhatsApp (só dígitos, com DDI)"
            value={active.contact.whatsappNumber}
            onChange={(value) =>
              edit((current) =>
                updateContact(current, { whatsappNumber: value }),
              )
            }
          />
          <Field
            label="WhatsApp visível"
            value={active.contact.whatsappDisplay}
            onChange={(value) =>
              edit((current) =>
                updateContact(current, { whatsappDisplay: value }),
              )
            }
          />
          {active.contact.socials.map((item, index) => (
            <div
              key={`social-${index}`}
              className="grid gap-3 border-t border-border pt-4"
            >
              <Field
                label="Nome"
                value={item.name}
                onChange={(value) =>
                  edit((current) =>
                    updateSocial(current, index, { name: value }),
                  )
                }
              />
              <Field
                label="Usuário"
                value={item.handle}
                onChange={(value) =>
                  edit((current) =>
                    updateSocial(current, index, { handle: value }),
                  )
                }
              />
              <Field
                label="Link"
                value={item.href}
                onChange={(value) =>
                  edit((current) =>
                    updateSocial(current, index, { href: value }),
                  )
                }
              />
              <button
                type="button"
                className={ghostBtn}
                onClick={() =>
                  edit((current) => ({
                    ...current,
                    contact: {
                      ...current.contact,
                      socials: current.contact.socials.filter(
                        (_, entryIndex) => entryIndex !== index,
                      ),
                    },
                  }))
                }
              >
                Remover rede
              </button>
            </div>
          ))}
          <button
            type="button"
            className={ghostBtn}
            onClick={() =>
              edit((current) => ({
                ...current,
                contact: {
                  ...current.contact,
                  socials: [
                    ...current.contact.socials,
                    { name: "", handle: "", href: "https://" },
                  ],
                },
              }))
            }
          >
            Adicionar rede
          </button>
        </Section>
      </main>

      <div className="fixed inset-x-0 bottom-0 z-10 border-t border-border bg-background/95 px-4 py-3 backdrop-blur">
        <div className="mx-auto flex max-w-3xl flex-col gap-2 sm:flex-row">
          <button
            type="button"
            className={`${primaryBtn} sm:flex-1`}
            disabled={busy}
            onClick={() => void save()}
          >
            {busy ? "Salvando…" : "Salvar"}
          </button>
          <button
            type="button"
            className={ghostBtn}
            onClick={() => void logout()}
          >
            Sair
          </button>
        </div>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-b border-border py-6">
      <h2 className="font-display text-2xl font-bold">{title}</h2>
      <div className="mt-4 grid gap-4">{children}</div>
    </section>
  );
}

function Field({
  label,
  value,
  onChange,
  multiline = false,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  multiline?: boolean;
}) {
  return (
    <label className="block">
      <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
        {label}
      </span>
      {multiline ? (
        <textarea
          className={inputCls}
          rows={4}
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
      ) : (
        <input
          className={inputCls}
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
      )}
    </label>
  );
}

function move<T>(list: T[], index: number, direction: -1 | 1): T[] {
  const target = index + direction;
  if (target < 0 || target >= list.length) return list;
  const copy = list.slice();
  const current = copy[index];
  const swapped = copy[target];
  if (current === undefined || swapped === undefined) return list;
  copy[index] = swapped;
  copy[target] = current;
  return copy;
}

function moveRecord<T>(
  record: Record<Lang, T[]>,
  index: number,
  direction: -1 | 1,
): Record<Lang, T[]> {
  return {
    pt: move(record.pt, index, direction),
    en: move(record.en, index, direction),
    es: move(record.es, index, direction),
  };
}

function removeAt<T>(
  record: Record<Lang, T[]>,
  index: number,
): Record<Lang, T[]> {
  const drop = (list: T[]) =>
    list.filter((_, entryIndex) => entryIndex !== index);
  return { pt: drop(record.pt), en: drop(record.en), es: drop(record.es) };
}

function appendArea(record: SiteContent["areas"]): SiteContent["areas"] {
  const blank = { name: "", detail: "" };
  return {
    pt: [...record.pt, blank],
    en: [...record.en, { ...blank }],
    es: [...record.es, { ...blank }],
  };
}

function updateArea(
  content: SiteContent,
  lang: Lang,
  index: number,
  patch: Partial<{ name: string; detail: string }>,
): SiteContent {
  return {
    ...content,
    areas: {
      ...content.areas,
      [lang]: content.areas[lang].map((item, entryIndex) =>
        entryIndex === index ? { ...item, ...patch } : item,
      ),
    },
  };
}

function updateAvailability(
  content: SiteContent,
  lang: Lang,
  patch: Partial<{ title: string; lead: string }>,
): SiteContent {
  return {
    ...content,
    availability: {
      ...content.availability,
      [lang]: { ...content.availability[lang], ...patch },
    },
  };
}

function updatePoint(
  content: SiteContent,
  lang: Lang,
  index: number,
  value: string,
): SiteContent {
  return {
    ...content,
    availability: {
      ...content.availability,
      [lang]: {
        ...content.availability[lang],
        points: content.availability[lang].points.map((point, entryIndex) =>
          entryIndex === index ? value : point,
        ),
      },
    },
  };
}

function addPoint(
  record: SiteContent["availability"],
): SiteContent["availability"] {
  return {
    pt: { ...record.pt, points: [...record.pt.points, ""] },
    en: { ...record.en, points: [...record.en.points, ""] },
    es: { ...record.es, points: [...record.es.points, ""] },
  };
}

function removePoint(
  record: SiteContent["availability"],
  index: number,
): SiteContent["availability"] {
  const drop = (points: string[]) =>
    points.filter((_, entryIndex) => entryIndex !== index);
  return {
    pt: { ...record.pt, points: drop(record.pt.points) },
    en: { ...record.en, points: drop(record.en.points) },
    es: { ...record.es, points: drop(record.es.points) },
  };
}

function emptyExperience(): Experience {
  const blank = { pt: "", en: "", es: "" };
  return {
    role: "",
    company: "",
    period: { ...blank },
    place: { ...blank },
    summary: { ...blank },
  };
}

function updateExperience(
  content: SiteContent,
  index: number,
  patch: Partial<Experience>,
): SiteContent {
  return {
    ...content,
    experiences: content.experiences.map((item, entryIndex) => {
      if (entryIndex !== index) return item;
      const next = { ...item, ...patch };
      if (patch.cases && patch.cases.length === 0) {
        const { cases: _cases, ...rest } = next;
        return rest;
      }
      return next;
    }),
  };
}

function updateExperienceText(
  content: SiteContent,
  index: number,
  field: "period" | "place" | "summary",
  lang: Lang,
  value: string,
): SiteContent {
  return {
    ...content,
    experiences: content.experiences.map((item, entryIndex) =>
      entryIndex === index
        ? { ...item, [field]: { ...item[field], [lang]: value } }
        : item,
    ),
  };
}

function updateHighlight(
  content: SiteContent,
  index: number,
  patch: Partial<Highlight>,
): SiteContent {
  return {
    ...content,
    highlights: content.highlights.map((item, entryIndex) =>
      entryIndex === index ? { ...item, ...patch } : item,
    ),
  };
}

function setHighlightOrg(
  content: SiteContent,
  index: number,
  org: string,
): SiteContent {
  return {
    ...content,
    highlights: content.highlights.map((item, entryIndex) => {
      if (entryIndex !== index) return item;
      if (!org.trim()) {
        const { org: _org, ...rest } = item;
        return rest;
      }
      return { ...item, org };
    }),
  };
}

function updateHighlightText(
  content: SiteContent,
  index: number,
  lang: Lang,
  value: string,
): SiteContent {
  return {
    ...content,
    highlights: content.highlights.map((item, entryIndex) =>
      entryIndex === index
        ? { ...item, summary: { ...item.summary, [lang]: value } }
        : item,
    ),
  };
}

function addHighlight(content: SiteContent, slug: string): SiteContent {
  const found = cases.find((item) => item.slug === slug);
  if (!found || content.highlights.some((item) => item.slug === slug))
    return content;
  const highlight: Highlight = {
    slug: found.slug,
    title: found.title,
    summary: { ...found.summary },
  };
  if (found.org) highlight.org = found.org;
  return { ...content, highlights: [...content.highlights, highlight] };
}

function updateContact(
  content: SiteContent,
  patch: Partial<SiteContent["contact"]>,
): SiteContent {
  return { ...content, contact: { ...content.contact, ...patch } };
}

function updateSocial(
  content: SiteContent,
  index: number,
  patch: Partial<SiteContent["contact"]["socials"][number]>,
): SiteContent {
  return {
    ...content,
    contact: {
      ...content.contact,
      socials: content.contact.socials.map((item, entryIndex) =>
        entryIndex === index ? { ...item, ...patch } : item,
      ),
    },
  };
}

function updateDraft(
  draft: LinkedInDraft,
  index: number,
  patch: Partial<Experience>,
): LinkedInDraft {
  return {
    ...draft,
    experiences: draft.experiences.map((item, entryIndex) =>
      entryIndex === index ? { ...item, ...patch } : item,
    ),
  };
}

function updateDraftLocalized(
  draft: LinkedInDraft,
  index: number,
  field: "period" | "place" | "summary",
  lang: Lang,
  value: string,
): LinkedInDraft {
  return {
    ...draft,
    experiences: draft.experiences.map((item, entryIndex) =>
      entryIndex === index
        ? { ...item, [field]: { ...item[field], [lang]: value } }
        : item,
    ),
  };
}

function copyPortuguese(draft: LinkedInDraft, index: number): LinkedInDraft {
  return {
    ...draft,
    experiences: draft.experiences.map((item, entryIndex) => {
      if (entryIndex !== index) return item;
      return {
        ...item,
        period: { pt: item.period.pt, en: item.period.pt, es: item.period.pt },
        place: { pt: item.place.pt, en: item.place.pt, es: item.place.pt },
        summary: {
          pt: item.summary.pt,
          en: item.summary.pt,
          es: item.summary.pt,
        },
      };
    }),
  };
}
