import { useLang } from "@/lib/i18n/use-lang";
import type { Lang } from "@/lib/i18n";
import { useRef, useState } from "react";
import {
  BookOpen,
  FileUp,
  Link2,
  Plus,
  RotateCcw,
  Search,
  ShieldAlert,
} from "lucide-react";
import {
  answerWithContext,
  demoCorpus,
  evaluateRetrieval,
  type Retrieval,
  type SourceDocument,
} from "@/lib/labs/engines";
import {
  DemoFrame,
  FieldLabel,
  inputClass,
  secondaryButtonClass,
} from "../LabUI";

const MAX_DOCUMENTS = 12;
const MAX_CHARACTERS = 20_000;

type RagAnswer = ReturnType<typeof answerWithContext> | null;

const copy = {
  pt: {
    "Informe título e conteúdo.": "Informe título e conteúdo.",
    "Documento indexado localmente. Nada foi enviado a serviços externos.":
      "Documento indexado localmente. Nada foi enviado a serviços externos.",
    pending: "pending",
    "Não foi possível adicionar o documento.":
      "Não foi possível adicionar o documento.",
    "Arquivo acima do limite de 1 MB.": "Arquivo acima do limite de 1 MB.",
    "PDF acima do limite de 10 páginas.": "PDF acima do limite de 10 páginas.",
    "Texto extraído acima de 20 mil caracteres.":
      "Texto extraído acima de 20 mil caracteres.",
    "Formato não suportado. Use PDF, Markdown ou TXT.":
      "Formato não suportado. Use PDF, Markdown ou TXT.",
    "Falha ao ler arquivo.": "Falha ao ler arquivo.",
    "Use uma URL HTTPS pública, sem credenciais.":
      "Use uma URL HTTPS pública, sem credenciais.",
    "Recurso acima de 1 MB.": "Recurso acima de 1 MB.",
    "A URL precisa retornar texto, Markdown, HTML ou JSON.":
      "A URL precisa retornar texto, Markdown, HTML ou JSON.",
    "Tempo limite de 8 segundos.": "Tempo limite de 8 segundos.",
    "Falha desconhecida.": "Falha desconhecida.",
    "Chat com retrieval e fontes": "Chat com retrieval e fontes",
    "Resposta extractiva local — não há chamada a LLM, embeddings externos ou vector DB.":
      "Resposta extractiva local — não há chamada a LLM, embeddings externos ou vector DB.",
    "Corpus (": "Corpus (",
    "/": "/",
    ")": ")",
    "Corpus de demonstração restaurado.": "Corpus de demonstração restaurado.",
    Restaurar: "Restaurar",
    "Adicionar conhecimento": "Adicionar conhecimento",
    Título: "Título",
    "Nota de arquitetura": "Nota de arquitetura",
    "Fonte / metadado": "Fonte / metadado",
    "Markdown ou texto (máx. 20 mil caracteres)":
      "Markdown ou texto (máx. 20 mil caracteres)",
    "Cole aqui o conteúdo a indexar…": "Cole aqui o conteúdo a indexar…",
    "Indexar texto": "Indexar texto",
    "Arquivo para ingestão": "Arquivo para ingestão",
    "PDF / MD / TXT": "PDF / MD / TXT",
    "URL pública HTTPS (depende de CORS)":
      "URL pública HTTPS (depende de CORS)",
    Buscar: "Buscar",
    "Pergunta ao corpus": "Pergunta ao corpus",
    "Top-k:": "Top-k:",
    "Hybrid search": "Hybrid search",
    "Reranking local": "Reranking local",
    "Recuperar e responder": "Recuperar e responder",
    "Métricas de avaliação do retrieval": "Métricas de avaliação do retrieval",
    "precision@": "precision@",
    ":": ":",
    "%": "%",
    "recall@": "recall@",
    "4 casos rotulados": "4 casos rotulados",
    "Possível prompt injection detectado; a linha de instrução foi removida da consulta.":
      "Possível prompt injection detectado; a linha de instrução foi removida da consulta.",
    "Fallback sem evidência": "Fallback sem evidência",
    "Resposta fundamentada · adapter extractivo":
      "Resposta fundamentada · adapter extractivo",
    "[": "[",
    "]": "]",
    score: "score",
    "· chunk": "· chunk",
    "Limite de ": "Limite de ",
    " documentos por sessão.": " documentos por sessão.",
    " caracteres por documento.": " caracteres por documento.",
    "Falha de ingestão: ": "Falha de ingestão: ",
    "URL não ingerida: ": "URL não ingerida: ",
    ". O site de origem também precisa permitir CORS.":
      ". O site de origem também precisa permitir CORS.",
    "Não encontrei contexto suficiente no corpus para responder com segurança.":
      "Não encontrei contexto suficiente no corpus para responder com segurança.",
  },
  en: {
    "Informe título e conteúdo.": "Enter a title and content.",
    "Documento indexado localmente. Nada foi enviado a serviços externos.":
      "Document indexed locally. Nothing was sent to external services.",
    pending: "pending",
    "Não foi possível adicionar o documento.": "Unable to add the document.",
    "Arquivo acima do limite de 1 MB.": "File exceeds the 1 MB limit.",
    "PDF acima do limite de 10 páginas.": "PDF exceeds the 10-page limit.",
    "Texto extraído acima de 20 mil caracteres.":
      "Extracted text exceeds 20,000 characters.",
    "Formato não suportado. Use PDF, Markdown ou TXT.":
      "Unsupported format. Use PDF, Markdown, or TXT.",
    "Falha ao ler arquivo.": "Unable to read the file.",
    "Use uma URL HTTPS pública, sem credenciais.":
      "Use a public HTTPS URL without credentials.",
    "Recurso acima de 1 MB.": "Resource exceeds 1 MB.",
    "A URL precisa retornar texto, Markdown, HTML ou JSON.":
      "The URL must return text, Markdown, HTML, or JSON.",
    "Tempo limite de 8 segundos.": "The 8-second time limit was reached.",
    "Falha desconhecida.": "Unknown error.",
    "Chat com retrieval e fontes": "Retrieval chat with sources",
    "Resposta extractiva local — não há chamada a LLM, embeddings externos ou vector DB.":
      "Local extractive answers — no LLM, external embeddings, or vector database calls.",
    "Corpus (": "Corpus (",
    "/": "/",
    ")": ")",
    "Corpus de demonstração restaurado.": "Demo corpus restored.",
    Restaurar: "Reset",
    "Adicionar conhecimento": "Add knowledge",
    Título: "Title",
    "Nota de arquitetura": "Architecture note",
    "Fonte / metadado": "Source / metadata",
    "Markdown ou texto (máx. 20 mil caracteres)":
      "Markdown or text (max. 20,000 characters)",
    "Cole aqui o conteúdo a indexar…": "Paste the content to index here…",
    "Indexar texto": "Index text",
    "Arquivo para ingestão": "File to ingest",
    "PDF / MD / TXT": "PDF / MD / TXT",
    "URL pública HTTPS (depende de CORS)": "Public HTTPS URL (requires CORS)",
    Buscar: "Fetch",
    "Pergunta ao corpus": "Ask the corpus",
    "Top-k:": "Top-k:",
    "Hybrid search": "Hybrid search",
    "Reranking local": "Local reranking",
    "Recuperar e responder": "Retrieve and answer",
    "Métricas de avaliação do retrieval": "Retrieval evaluation metrics",
    "precision@": "precision@",
    ":": ":",
    "%": "%",
    "recall@": "recall@",
    "4 casos rotulados": "4 labeled test cases",
    "Possível prompt injection detectado; a linha de instrução foi removida da consulta.":
      "Possible prompt injection detected; the instruction line was removed from the query.",
    "Fallback sem evidência": "Fallback: insufficient evidence",
    "Resposta fundamentada · adapter extractivo":
      "Grounded answer · extractive adapter",
    "[": "[",
    "]": "]",
    score: "score",
    "· chunk": "· chunk",
    "Limite de ": "Limit of ",
    " documentos por sessão.": " documents per session.",
    " caracteres por documento.": " characters per document.",
    "Falha de ingestão: ": "Ingestion failed: ",
    "URL não ingerida: ": "URL ingestion failed: ",
    ". O site de origem também precisa permitir CORS.":
      ". The source website must also allow CORS.",
    "Não encontrei contexto suficiente no corpus para responder com segurança.":
      "I couldn't find enough context in the corpus to provide a reliable answer.",
  },
  es: {
    "Informe título e conteúdo.": "Introduce un título y contenido.",
    "Documento indexado localmente. Nada foi enviado a serviços externos.":
      "Documento indexado localmente. No se ha enviado nada a servicios externos.",
    pending: "pendiente",
    "Não foi possível adicionar o documento.":
      "No se pudo añadir el documento.",
    "Arquivo acima do limite de 1 MB.": "El archivo supera el límite de 1 MB.",
    "PDF acima do limite de 10 páginas.":
      "El PDF supera el límite de 10 páginas.",
    "Texto extraído acima de 20 mil caracteres.":
      "El texto extraído supera los 20.000 caracteres.",
    "Formato não suportado. Use PDF, Markdown ou TXT.":
      "Formato no compatible. Usa PDF, Markdown o TXT.",
    "Falha ao ler arquivo.": "No se pudo leer el archivo.",
    "Use uma URL HTTPS pública, sem credenciais.":
      "Usa una URL HTTPS pública sin credenciales.",
    "Recurso acima de 1 MB.": "El recurso supera 1 MB.",
    "A URL precisa retornar texto, Markdown, HTML ou JSON.":
      "La URL debe devolver texto, Markdown, HTML o JSON.",
    "Tempo limite de 8 segundos.":
      "Se agotó el tiempo de espera de 8 segundos.",
    "Falha desconhecida.": "Error desconocido.",
    "Chat com retrieval e fontes": "Chat con recuperación y fuentes",
    "Resposta extractiva local — não há chamada a LLM, embeddings externos ou vector DB.":
      "Respuestas extractivas locales: sin llamadas a LLM, embeddings externos ni bases de datos vectoriales.",
    "Corpus (": "Corpus (",
    "/": "/",
    ")": ")",
    "Corpus de demonstração restaurado.": "Corpus de demostración restaurado.",
    Restaurar: "Restaurar",
    "Adicionar conhecimento": "Añadir conocimiento",
    Título: "Título",
    "Nota de arquitetura": "Nota de arquitectura",
    "Fonte / metadado": "Fuente / metadatos",
    "Markdown ou texto (máx. 20 mil caracteres)":
      "Markdown o texto (máx. 20.000 caracteres)",
    "Cole aqui o conteúdo a indexar…":
      "Pega aquí el contenido que quieras indexar…",
    "Indexar texto": "Indexar texto",
    "Arquivo para ingestão": "Archivo para la ingesta",
    "PDF / MD / TXT": "PDF / MD / TXT",
    "URL pública HTTPS (depende de CORS)": "URL HTTPS pública (requiere CORS)",
    Buscar: "Obtener",
    "Pergunta ao corpus": "Pregunta al corpus",
    "Top-k:": "Top-k:",
    "Hybrid search": "Búsqueda híbrida",
    "Reranking local": "Reordenación local",
    "Recuperar e responder": "Recuperar y responder",
    "Métricas de avaliação do retrieval":
      "Métricas de evaluación de la recuperación",
    "precision@": "precisión@",
    ":": ":",
    "%": "%",
    "recall@": "exhaustividad@",
    "4 casos rotulados": "4 casos etiquetados",
    "Possível prompt injection detectado; a linha de instrução foi removida da consulta.":
      "Se detectó una posible inyección de instrucciones; se eliminó esa línea de la consulta.",
    "Fallback sem evidência": "Respuesta alternativa sin evidencia",
    "Resposta fundamentada · adapter extractivo":
      "Respuesta fundamentada · adaptador extractivo",
    "[": "[",
    "]": "]",
    score: "puntuación",
    "· chunk": "· fragmento",
    "Limite de ": "Límite de ",
    " documentos por sessão.": " documentos por sesión.",
    " caracteres por documento.": " caracteres por documento.",
    "Falha de ingestão: ": "Error de ingesta: ",
    "URL não ingerida: ": "No se pudo ingerir la URL: ",
    ". O site de origem também precisa permitir CORS.":
      ". El sitio de origen también debe permitir CORS.",
    "Não encontrei contexto suficiente no corpus para responder com segurança.":
      "No encontré suficiente contexto en el corpus para responder con seguridad.",
  },
} satisfies Record<Lang, Record<string, string>>;

export function RagDemo() {
  const { lang } = useLang();
  const t = copy[lang];
  const tr = (value: string): string => {
    const messages: Readonly<Record<string, string>> = t;
    const exact = messages[value];
    if (exact !== undefined) return exact;
    // Translate known dynamic message fragments; preserve unknown text verbatim.
    return Object.entries(messages)
      .filter(
        ([key]) =>
          key.startsWith(" ") ||
          key.endsWith(" ") ||
          key.endsWith("=") ||
          key.startsWith("×") ||
          key.startsWith(";") ||
          key.startsWith(". O site"),
      )
      .sort(([a], [b]) => b.length - a.length)
      .reduce(
        (text, [key, translated]) => text.split(key).join(translated),
        value,
      );
  };

  const [documents, setDocuments] = useState<SourceDocument[]>(demoCorpus);
  const [question, setQuestion] = useState(
    "Qual é o prazo para solicitar férias?",
  );
  const [topK, setTopK] = useState(3);
  const [hybrid, setHybrid] = useState(true);
  const [rerank, setRerank] = useState(true);
  const [result, setResult] = useState<RagAnswer>(null);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [source, setSource] = useState("manual://documento");
  const [url, setUrl] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const evaluation = evaluateRetrieval(documents, topK);

  const runQuery = () =>
    setResult(answerWithContext(documents, question, { topK, hybrid, rerank }));

  const addDocument = (document: SourceDocument) => {
    if (documents.length >= MAX_DOCUMENTS)
      throw new Error(`Limite de ${MAX_DOCUMENTS} documentos por sessão.`);
    if (!document.title.trim() || !document.content.trim())
      throw new Error(t["Informe título e conteúdo."]);
    if (document.content.length > MAX_CHARACTERS)
      throw new Error(
        `Limite de ${MAX_CHARACTERS.toLocaleString("pt-BR")} caracteres por documento.`,
      );
    setDocuments((current) => [
      ...current,
      {
        ...document,
        id: `custom-${Date.now()}`,
        content: document.content.slice(0, MAX_CHARACTERS),
      },
    ]);
    setResult(null);
    setTitle("");
    setContent("");
    setNotice(
      t["Documento indexado localmente. Nada foi enviado a serviços externos."],
    );
  };

  const addManual = () => {
    try {
      addDocument({
        id: t["pending"],
        title,
        content,
        source: source || "manual://documento",
      });
    } catch (error) {
      setNotice(
        error instanceof Error
          ? error.message
          : t["Não foi possível adicionar o documento."],
      );
    }
  };

  const readFile = async (file: File) => {
    setBusy(true);
    setNotice("");
    try {
      if (file.size > 1_000_000)
        throw new Error(t["Arquivo acima do limite de 1 MB."]);
      let text = "";
      if (
        file.type === "application/pdf" ||
        file.name.toLowerCase().endsWith(".pdf")
      ) {
        const pdfjs = await import("pdfjs-dist");
        pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";
        const pdf = await pdfjs.getDocument({
          data: new Uint8Array(await file.arrayBuffer()),
        }).promise;
        if (pdf.numPages > 10)
          throw new Error(t["PDF acima do limite de 10 páginas."]);
        for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
          const page = await pdf.getPage(pageNumber);
          const textContent = await page.getTextContent();
          text += `${textContent.items.map((item) => ("str" in item ? item.str : "")).join(" ")}\n`;
          if (text.length > MAX_CHARACTERS)
            throw new Error(t["Texto extraído acima de 20 mil caracteres."]);
        }
      } else if (
        /\.(md|markdown|txt)$/i.test(file.name) ||
        file.type.startsWith("text/")
      ) {
        text = await file.text();
      } else {
        throw new Error(t["Formato não suportado. Use PDF, Markdown ou TXT."]);
      }
      addDocument({
        id: t["pending"],
        title: file.name,
        content: text,
        source: `upload-local://${file.name}`,
      });
    } catch (error) {
      setNotice(
        error instanceof Error
          ? `Falha de ingestão: ${error.message}`
          : t["Falha ao ler arquivo."],
      );
    } finally {
      setBusy(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  const readUrl = async () => {
    setBusy(true);
    setNotice("");
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 8_000);
    try {
      const parsed = new URL(url);
      if (parsed.protocol !== "https:" || parsed.username || parsed.password)
        throw new Error(t["Use uma URL HTTPS pública, sem credenciais."]);
      const response = await fetch(parsed, {
        signal: controller.signal,
        credentials: "omit",
        redirect: "follow",
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const length = Number(response.headers.get("content-length") ?? 0);
      if (length > 1_000_000) throw new Error(t["Recurso acima de 1 MB."]);
      const type = response.headers.get("content-type") ?? "";
      if (!/text\/|application\/(xhtml\+xml|json)/.test(type))
        throw new Error(
          t["A URL precisa retornar texto, Markdown, HTML ou JSON."],
        );
      const raw = await response.text();
      const text = type.includes("html")
        ? (new DOMParser().parseFromString(raw, "text/html").body.textContent ??
          "")
        : raw;
      addDocument({
        id: t["pending"],
        title: parsed.hostname,
        content: text,
        source: parsed.toString(),
      });
    } catch (error) {
      const message =
        error instanceof DOMException && error.name === "AbortError"
          ? t["Tempo limite de 8 segundos."]
          : error instanceof Error
            ? error.message
            : t["Falha desconhecida."];
      setNotice(
        `URL não ingerida: ${message}. O site de origem também precisa permitir CORS.`,
      );
    } finally {
      window.clearTimeout(timeout);
      setBusy(false);
    }
  };

  return (
    <DemoFrame
      title={t["Chat com retrieval e fontes"]}
      description={
        t[
          "Resposta extractiva local — não há chamada a LLM, embeddings externos ou vector DB."
        ]
      }
    >
      <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="space-y-5">
          <div>
            <div className="mb-3 flex items-center justify-between">
              <h3 className="flex items-center gap-2 font-display font-bold">
                <BookOpen className="h-4 w-4 text-primary" /> {t["Corpus ("]}
                {documents.length}
                {t["/"]}
                {MAX_DOCUMENTS}
                {t[")"]}
              </h3>
              <button
                type="button"
                className="text-xs text-muted-foreground hover:text-primary"
                onClick={() => {
                  setDocuments(demoCorpus);
                  setResult(null);
                  setNotice(t["Corpus de demonstração restaurado."]);
                }}
              >
                <RotateCcw className="mr-1 inline h-3 w-3" />
                {t["Restaurar"]}
              </button>
            </div>
            <ul className="max-h-48 space-y-2 overflow-auto pr-1">
              {documents.map((document) => (
                <li
                  key={document.id}
                  className="rounded-lg border border-border bg-background p-3"
                >
                  <p className="text-sm font-semibold">{document.title}</p>
                  <p className="mt-1 break-all font-mono text-[10px] text-muted-foreground">
                    {document.source}
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-border p-4">
            <h3 className="font-display font-bold">
              {t["Adicionar conhecimento"]}
            </h3>
            <div className="mt-4 space-y-3">
              <div>
                <FieldLabel htmlFor="rag-title">{t["Título"]}</FieldLabel>
                <input
                  id="rag-title"
                  className={inputClass}
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  maxLength={100}
                  placeholder={t["Nota de arquitetura"]}
                />
              </div>
              <div>
                <FieldLabel htmlFor="rag-source">
                  {t["Fonte / metadado"]}
                </FieldLabel>
                <input
                  id="rag-source"
                  className={inputClass}
                  value={source}
                  onChange={(event) => setSource(event.target.value)}
                  maxLength={300}
                />
              </div>
              <div>
                <FieldLabel htmlFor="rag-content">
                  {t["Markdown ou texto (máx. 20 mil caracteres)"]}
                </FieldLabel>
                <textarea
                  id="rag-content"
                  className={`${inputClass} min-h-28`}
                  value={content}
                  onChange={(event) => setContent(event.target.value)}
                  maxLength={MAX_CHARACTERS}
                  placeholder={t["Cole aqui o conteúdo a indexar…"]}
                />
              </div>
              <button
                type="button"
                className={secondaryButtonClass}
                onClick={addManual}
              >
                <Plus className="h-4 w-4" /> {t["Indexar texto"]}
              </button>
              <div className="flex flex-wrap gap-2 border-t border-border pt-4">
                <input
                  ref={fileRef}
                  type="file"
                  accept=".pdf,.md,.markdown,.txt,text/plain,text/markdown,application/pdf"
                  className="hidden"
                  aria-label={t["Arquivo para ingestão"]}
                  onChange={(event) => {
                    const file = event.target.files?.[0];
                    if (file) void readFile(file);
                  }}
                />
                <button
                  type="button"
                  className={secondaryButtonClass}
                  disabled={busy}
                  onClick={() => fileRef.current?.click()}
                >
                  <FileUp className="h-4 w-4" /> {t["PDF / MD / TXT"]}
                </button>
              </div>
              <div className="border-t border-border pt-4">
                <FieldLabel htmlFor="rag-url">
                  {t["URL pública HTTPS (depende de CORS)"]}
                </FieldLabel>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <input
                    id="rag-url"
                    className={inputClass}
                    type="url"
                    value={url}
                    onChange={(event) => setUrl(event.target.value)}
                    placeholder="https://exemplo.com/doc.md"
                  />
                  <button
                    type="button"
                    className={secondaryButtonClass}
                    disabled={busy || !url}
                    onClick={() => void readUrl()}
                  >
                    <Link2 className="h-4 w-4" /> {t["Buscar"]}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div>
          <FieldLabel htmlFor="rag-question">
            {t["Pergunta ao corpus"]}
          </FieldLabel>
          <textarea
            id="rag-question"
            className={`${inputClass} min-h-24`}
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            maxLength={500}
          />
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <div>
              <FieldLabel htmlFor="rag-topk">
                {t["Top-k:"]} {topK}
              </FieldLabel>
              <input
                id="rag-topk"
                type="range"
                min="1"
                max="5"
                value={topK}
                onChange={(event) => setTopK(Number(event.target.value))}
                className="w-full accent-primary"
              />
            </div>
            <label className="flex items-center gap-2 pt-6 text-sm">
              <input
                type="checkbox"
                checked={hybrid}
                onChange={(event) => setHybrid(event.target.checked)}
                className="h-4 w-4 accent-primary"
              />{" "}
              {t["Hybrid search"]}
            </label>
            <label className="flex items-center gap-2 pt-6 text-sm">
              <input
                type="checkbox"
                checked={rerank}
                onChange={(event) => setRerank(event.target.checked)}
                className="h-4 w-4 accent-primary"
              />{" "}
              {t["Reranking local"]}
            </label>
          </div>
          <button
            type="button"
            onClick={runQuery}
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
          >
            <Search className="h-4 w-4" /> {t["Recuperar e responder"]}
          </button>
          <div
            className="mt-4 flex flex-wrap gap-4 rounded-xl border border-border bg-background p-3 font-mono text-[11px] text-muted-foreground"
            aria-label={t["Métricas de avaliação do retrieval"]}
          >
            <span>
              {t["precision@"]}
              {topK}
              {t[":"]}{" "}
              <strong className="text-primary">
                {(evaluation.precision * 100).toFixed(0)}
                {t["%"]}
              </strong>
            </span>
            <span>
              {t["recall@"]}
              {topK}
              {t[":"]}{" "}
              <strong className="text-primary">
                {(evaluation.recall * 100).toFixed(0)}
                {t["%"]}
              </strong>
            </span>
            <span>{t["4 casos rotulados"]}</span>
          </div>
          {notice && (
            <p
              role="status"
              className="mt-4 rounded-xl border border-border bg-background p-3 text-sm text-muted-foreground"
            >
              {tr(notice)}
            </p>
          )}
          {result && (
            <div
              className="mt-5 rounded-2xl border border-border bg-background p-5"
              aria-live="polite"
            >
              {result.injectionDetected && (
                <p className="mb-3 flex gap-2 rounded-lg bg-accent/10 p-3 text-sm text-accent">
                  <ShieldAlert className="h-5 w-5 shrink-0" />
                  {
                    t[
                      "Possível prompt injection detectado; a linha de instrução foi removida da consulta."
                    ]
                  }
                </p>
              )}
              <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                {result.fallback
                  ? t["Fallback sem evidência"]
                  : t["Resposta fundamentada · adapter extractivo"]}
              </p>
              <p className="mt-3 leading-relaxed">{tr(result.answer)}</p>
              {result.results.length > 0 && (
                <ol className="mt-5 space-y-3 border-t border-border pt-4">
                  {result.results.map((item: Retrieval, index) => (
                    <li key={item.chunkId} className="text-sm">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <a
                          href={
                            item.source.startsWith("https://")
                              ? item.source
                              : undefined
                          }
                          target="_blank"
                          rel="noreferrer"
                          className="font-semibold text-primary"
                        >
                          {t["["]}
                          {index + 1}
                          {t["]"]} {item.title}
                        </a>
                        <span className="font-mono text-[10px] text-muted-foreground">
                          {t["score"]} {item.score.toFixed(3)}
                        </span>
                      </div>
                      <p className="mt-1 break-all font-mono text-[10px] text-muted-foreground">
                        {item.source} {t["· chunk"]} {item.chunkIndex}
                      </p>
                    </li>
                  ))}
                </ol>
              )}
            </div>
          )}
        </div>
      </div>
    </DemoFrame>
  );
}
