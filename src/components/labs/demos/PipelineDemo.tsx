import { useLang } from "@/lib/i18n/use-lang";
import type { Lang } from "@/lib/i18n";
import { useState } from "react";
import { Activity, Play, RotateCcw } from "lucide-react";
import {
  reprocessDlqItem,
  runDocumentPipeline,
  type PipelineInput,
  type PipelineResult,
} from "@/lib/labs/engines";
import { DemoFrame, secondaryButtonClass } from "../LabUI";

const initialDocuments: PipelineInput[] = [
  { externalId: "DOC-001", text: "Fatura mensal com pagamento confirmado." },
  { externalId: "DOC-002", text: "Relato de incidente: erro 500 no serviço." },
  {
    externalId: "DOC-003",
    text: "Fatura em duplicidade detectada pelo cliente.",
    transientFailures: 2,
  },
  { externalId: "DOC-001", text: "Fatura mensal com pagamento confirmado." },
  {
    externalId: "DOC-004",
    text: "Documento sintético com schema inválido.",
    invalid: true,
  },
  { externalId: "DOC-005", text: "Guia geral de onboarding da equipe." },
];

const copy = {
  pt: {
    "Pipeline runner com falha injetada": "Pipeline runner com falha injetada",
    "Fila e workers simulados em memória; a espera de 450 ms apenas torna o fluxo visual.":
      "Fila e workers simulados em memória; a espera de 450 ms apenas torna o fluxo visual.",
    "Processando lote…": "Processando lote…",
    "Executar lote sintético": "Executar lote sintético",
    "6 inputs · 1 duplicado · 2 retries · 1 DLQ":
      "6 inputs · 1 duplicado · 2 retries · 1 DLQ",
    "permanent error": "permanent error",
    duplicate: "duplicate",
    valid: "valid",
    Processados: "Processados",
    Duplicados: "Duplicados",
    Retries: "Retries",
    Latência: "Latência",
    Throughput: "Throughput",
    "Métricas medem a computação local do lote, não uma fila distribuída.":
      "Métricas medem a computação local do lote, não uma fila distribuída.",
    "Trace por correlation ID": "Trace por correlation ID",
    "·": "·",
    "Persistência em memória": "Persistência em memória",
    "Dead-letter queue": "Dead-letter queue",
    "Corrigir e reprocessar DOC-004": "Corrigir e reprocessar DOC-004",
    "REPLAY OK · novo correlation ID ·": "REPLAY OK · novo correlation ID ·",
    "item persistido": "item persistido",
    " transient errors": " transient errors",
    "Payload inválido; erro permanente sem retry":
      "Payload inválido; erro permanente sem retry",
    "Payload inválido": "Payload inválido",
    "Schema e limites validados": "Schema e limites validados",
    "Chave de idempotência já persistida":
      "Chave de idempotência já persistida",
    "Falha transitória; backoff=": "Falha transitória; backoff=",
    "Retries esgotados após 3 tentativas":
      "Retries esgotados após 3 tentativas",
    "Falha transitória persistente": "Falha transitória persistente",
    "Tentativa ": "Tentativa ",
    "; enriquecimento local concluído": "; enriquecimento local concluído",
    "Categoria=": "Categoria=",
    "Checkpoint salvo; key=": "Checkpoint salvo; key=",
    financeiro: "financeiro",
    suporte: "suporte",
    geral: "geral",
    "/": "/",
    ")": ")",
    ":": ":",
    "[": "[",
    "]": "]",
    ms: "ms",
  },
  en: {
    "Pipeline runner com falha injetada":
      "Pipeline runner with fault injection",
    "Fila e workers simulados em memória; a espera de 450 ms apenas torna o fluxo visual.":
      "Queue and workers simulated in memory; the 450 ms delay only makes the flow visible.",
    "Processando lote…": "Processing batch…",
    "Executar lote sintético": "Run synthetic batch",
    "6 inputs · 1 duplicado · 2 retries · 1 DLQ":
      "6 inputs · 1 duplicate · 2 retries · 1 DLQ",
    "permanent error": "permanent error",
    duplicate: "duplicate",
    valid: "valid",
    Processados: "Processed",
    Duplicados: "Duplicates",
    Retries: "Retries",
    Latência: "Latency",
    Throughput: "Throughput",
    "Métricas medem a computação local do lote, não uma fila distribuída.":
      "Metrics measure local batch processing, not a distributed queue.",
    "Trace por correlation ID": "Trace by correlation ID",
    "·": "·",
    "Persistência em memória": "In-memory persistence",
    "Dead-letter queue": "Dead-letter queue",
    "Corrigir e reprocessar DOC-004": "Fix and reprocess DOC-004",
    "REPLAY OK · novo correlation ID ·": "REPLAY OK · new correlation ID ·",
    "item persistido": "item persisted",
    " transient errors": " transient errors",
    "Payload inválido; erro permanente sem retry":
      "Invalid payload; permanent error, no retry",
    "Payload inválido": "Invalid payload",
    "Schema e limites validados": "Schema and limits validated",
    "Chave de idempotência já persistida": "Idempotency key already persisted",
    "Falha transitória; backoff=": "Transient failure; backoff=",
    "Retries esgotados após 3 tentativas": "Retries exhausted after 3 attempts",
    "Falha transitória persistente": "Persistent transient failure",
    "Tentativa ": "Attempt ",
    "; enriquecimento local concluído": "; local enrichment complete",
    "Categoria=": "Category=",
    "Checkpoint salvo; key=": "Checkpoint saved; key=",
    financeiro: "finance",
    suporte: "support",
    geral: "general",
    "/": "/",
    ")": ")",
    ":": ":",
    "[": "[",
    "]": "]",
    ms: "ms",
  },
  es: {
    "Pipeline runner com falha injetada":
      "Ejecutor de pipeline con inyección de fallos",
    "Fila e workers simulados em memória; a espera de 450 ms apenas torna o fluxo visual.":
      "Cola y workers simulados en memoria; la espera de 450 ms solo permite visualizar el flujo.",
    "Processando lote…": "Procesando lote…",
    "Executar lote sintético": "Ejecutar lote sintético",
    "6 inputs · 1 duplicado · 2 retries · 1 DLQ":
      "6 entradas · 1 duplicado · 2 reintentos · 1 DLQ",
    "permanent error": "error permanente",
    duplicate: "duplicado",
    valid: "válido",
    Processados: "Procesados",
    Duplicados: "Duplicados",
    Retries: "Reintentos",
    Latência: "Latencia",
    Throughput: "Rendimiento",
    "Métricas medem a computação local do lote, não uma fila distribuída.":
      "Las métricas miden el procesamiento local del lote, no una cola distribuida.",
    "Trace por correlation ID": "Traza por ID de correlación",
    "·": "·",
    "Persistência em memória": "Persistencia en memoria",
    "Dead-letter queue": "Cola de mensajes fallidos",
    "Corrigir e reprocessar DOC-004": "Corregir y reprocesar DOC-004",
    "REPLAY OK · novo correlation ID ·":
      "REPROCESADO OK · nuevo ID de correlación ·",
    "item persistido": "elemento guardado",
    " transient errors": " errores transitorios",
    "Payload inválido; erro permanente sem retry":
      "Payload no válido; error permanente sin reintento",
    "Payload inválido": "Payload no válido",
    "Schema e limites validados": "Esquema y límites validados",
    "Chave de idempotência já persistida": "Clave de idempotencia ya guardada",
    "Falha transitória; backoff=": "Fallo transitorio; espera=",
    "Retries esgotados após 3 tentativas":
      "Reintentos agotados tras 3 intentos",
    "Falha transitória persistente": "Fallo transitorio persistente",
    "Tentativa ": "Intento ",
    "; enriquecimento local concluído": "; enriquecimiento local completado",
    "Categoria=": "Categoría=",
    "Checkpoint salvo; key=": "Punto de control guardado; clave=",
    financeiro: "finanzas",
    suporte: "soporte",
    geral: "general",
    "/": "/",
    ")": ")",
    ":": ":",
    "[": "[",
    "]": "]",
    ms: "ms",
  },
} satisfies Record<Lang, Record<string, string>>;

export function PipelineDemo() {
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

  const [result, setResult] = useState<PipelineResult | null>(null);
  const [running, setRunning] = useState(false);
  const [replayed, setReplayed] = useState<PipelineResult | null>(null);

  const run = () => {
    setRunning(true);
    setReplayed(null);
    // The delay only makes the asynchronous UI visible; processing itself is local.
    window.setTimeout(() => {
      setResult(runDocumentPipeline(initialDocuments));
      setRunning(false);
    }, 450);
  };

  return (
    <DemoFrame
      title={t["Pipeline runner com falha injetada"]}
      description={
        t[
          "Fila e workers simulados em memória; a espera de 450 ms apenas torna o fluxo visual."
        ]
      }
    >
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={run}
          disabled={running}
          className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground disabled:opacity-60"
        >
          <Play className="h-4 w-4" />
          {running ? t["Processando lote…"] : t["Executar lote sintético"]}
        </button>
        <span className="font-mono text-xs text-muted-foreground">
          {t["6 inputs · 1 duplicado · 2 retries · 1 DLQ"]}
        </span>
      </div>
      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
        {initialDocuments.map((document, index) => (
          <div
            key={`${document.externalId}-${index}`}
            className="rounded-xl border border-border bg-background p-3"
          >
            <p className="font-mono text-xs text-primary">
              {document.externalId}
            </p>
            <p className="mt-2 line-clamp-2 text-xs text-muted-foreground">
              {document.text}
            </p>
            <p className="mt-2 font-mono text-[10px] text-accent">
              {document.invalid
                ? t["permanent error"]
                : document.transientFailures
                  ? tr(`${document.transientFailures} transient errors`)
                  : index === 3
                    ? t["duplicate"]
                    : t["valid"]}
            </p>
          </div>
        ))}
      </div>
      {result && (
        <div className="mt-7 space-y-6" aria-live="polite">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
            {[
              [t["Processados"], result.metrics.processed],
              [t["Duplicados"], result.metrics.duplicates],
              [t["Retries"], result.metrics.retries],
              [t["Latência"], `${result.metrics.latencyMs} ms`],
              [t["Throughput"], `${result.metrics.throughputPerSecond}/s`],
            ].map(([label, value]) => (
              <div
                key={label}
                className="rounded-xl border border-border bg-background p-4"
              >
                <p className="font-display text-2xl font-bold text-primary">
                  {value}
                </p>
                <p className="mt-1 font-mono text-[10px] uppercase text-muted-foreground">
                  {label}
                </p>
              </div>
            ))}
          </div>
          <p className="-mt-3 text-xs text-muted-foreground">
            {
              t[
                "Métricas medem a computação local do lote, não uma fila distribuída."
              ]
            }
          </p>
          <div className="rounded-2xl border border-border bg-background p-4">
            <h3 className="flex items-center gap-2 font-display font-bold">
              <Activity className="h-4 w-4 text-primary" />{" "}
              {t["Trace por correlation ID"]}
            </h3>
            <ol className="mt-4 max-h-96 space-y-2 overflow-auto font-mono text-[11px]">
              {result.events.map((event, index) => (
                <li
                  key={`${event.correlationId}-${tr(event.stage)}-${index}`}
                  className="grid gap-1 rounded-lg border border-border p-3 sm:grid-cols-[7rem_7rem_6rem_1fr]"
                >
                  <span className="text-muted-foreground">
                    {event.externalId}
                  </span>
                  <span>{tr(event.stage)}</span>
                  <span
                    className={
                      event.status === "OK" ? "text-primary" : "text-accent"
                    }
                  >
                    {tr(event.status)}
                  </span>
                  <span className="break-all text-muted-foreground">
                    {event.correlationId} {t["·"]} {tr(event.detail)}
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-border p-4">
              <h3 className="font-display font-bold">
                {t["Persistência em memória"]}
              </h3>
              <pre className="mt-3 overflow-auto whitespace-pre-wrap font-mono text-[11px] text-muted-foreground">
                {JSON.stringify(
                  result.persisted,
                  (_key, value: unknown) =>
                    typeof value === "string" ? tr(value) : value,
                  2,
                )}
              </pre>
            </div>
            <div className="rounded-2xl border border-accent/30 p-4">
              <h3 className="font-display font-bold text-accent">
                {t["Dead-letter queue"]}
              </h3>
              <pre className="mt-3 overflow-auto whitespace-pre-wrap font-mono text-[11px] text-muted-foreground">
                {JSON.stringify(
                  result.dlq,
                  (_key, value: unknown) =>
                    typeof value === "string" ? tr(value) : value,
                  2,
                )}
              </pre>
              {result.dlq.length > 0 && (
                <button
                  type="button"
                  className={`${secondaryButtonClass} mt-4`}
                  onClick={() =>
                    setReplayed(reprocessDlqItem(initialDocuments[4]!))
                  }
                >
                  <RotateCcw className="h-4 w-4" />{" "}
                  {t["Corrigir e reprocessar DOC-004"]}
                </button>
              )}
            </div>
          </div>
          {replayed && (
            <div className="rounded-xl border border-primary/30 bg-primary/5 p-4">
              <p className="font-mono text-xs text-primary">
                {t["REPLAY OK · novo correlation ID ·"]}{" "}
                {replayed.metrics.processed} {t["item persistido"]}
              </p>
              <pre className="mt-2 overflow-auto font-mono text-[11px] text-muted-foreground">
                {JSON.stringify(
                  replayed.persisted,
                  (_key, value: unknown) =>
                    typeof value === "string" ? tr(value) : value,
                  2,
                )}
              </pre>
            </div>
          )}
        </div>
      )}
    </DemoFrame>
  );
}
