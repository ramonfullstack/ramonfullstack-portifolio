import { useLang } from "@/lib/i18n/use-lang";
import type { Lang } from "@/lib/i18n";
import { useState } from "react";
import { Check, GitBranch, Play, UserCheck, X } from "lucide-react";
import {
  resolveApproval,
  runSupportWorkflow,
  type SupportState,
} from "@/lib/labs/engines";
import {
  DemoFrame,
  FieldLabel,
  inputClass,
  secondaryButtonClass,
} from "../LabUI";

const copy = {
  pt: {
    "Falha no workflow.": "Falha no workflow.",
    "Stateful support graph": "Stateful support graph",
    "Máquina de estados TypeScript inspirada em LangGraph; nenhum modelo ou framework externo é chamado.":
      "Máquina de estados TypeScript inspirada em LangGraph; nenhum modelo ou framework externo é chamado.",
    "Ticket de suporte": "Ticket de suporte",
    "Injetar uma falha transitória na tool":
      "Injetar uma falha transitória na tool",
    "Executar grafo": "Executar grafo",
    "Usar caso de cobrança": "Usar caso de cobrança",
    "Estado tipado": "Estado tipado",
    "Execution log": "Execution log",
    "Execute o grafo para visualizar cada transição.":
      "Execute o grafo para visualizar cada transição.",
    "Aprovação humana necessária": "Aprovação humana necessária",
    Aprovar: "Aprovar",
    Rejeitar: "Rejeitar",
    "Workflow finalizado ·": "Workflow finalizado ·",
    "Rascunho aprovado. Nenhuma mensagem foi enviada: o adapter externo está desconectado.":
      "Rascunho aprovado. Nenhuma mensagem foi enviada: o adapter externo está desconectado.",
    "Rascunho rejeitado. O estado está pronto para revisão; nenhuma ação externa ocorreu.":
      "Rascunho rejeitado. O estado está pronto para revisão; nenhuma ação externa ocorreu.",
    Tool: "Tool",
    valid: "valid",
    suporte: "suporte",
    "STEP_LIMIT: execução interrompida após 8 passos.":
      "STEP_LIMIT: execução interrompida após 8 passos.",
    "INVALID_TICKET: descreva o ticket antes de executar.":
      "INVALID_TICKET: descreva o ticket antes de executar.",
    "última mudança": "última mudança",
    "resposta baseada no resultado da tool":
      "resposta baseada no resultado da tool",
    "Recomendo acionar a triagem de incidente, preservar logs e validar o último deploy. O status exibido é sintético.":
      "Recomendo acionar a triagem de incidente, preservar logs e validar o último deploy. O status exibido é sintético.",
    "Recomendo conferir os identificadores da cobrança no sistema interno antes de qualquer ajuste. Nenhuma ação externa foi executada.":
      "Recomendo conferir os identificadores da cobrança no sistema interno antes de qualquer ajuste. Nenhuma ação externa foi executada.",
    "Recomendo consultar o guia inicial e detalhar o resultado esperado. Nenhuma ação externa foi executada.":
      "Recomendo consultar o guia inicial e detalhar o resultado esperado. Nenhuma ação externa foi executada.",
    approved: "approved",
    rejected: "rejected",
    pending: "pending",
    "/": "/",
    ")": ")",
    ":": ":",
    "[": "[",
    "]": "]",
    ms: "ms",
    "·": "·",
  },
  en: {
    "Falha no workflow.": "Workflow failed.",
    "Stateful support graph": "Stateful support graph",
    "Máquina de estados TypeScript inspirada em LangGraph; nenhum modelo ou framework externo é chamado.":
      "A TypeScript state machine inspired by LangGraph; no external model or framework is called.",
    "Ticket de suporte": "Support ticket",
    "Injetar uma falha transitória na tool": "Inject a transient tool failure",
    "Executar grafo": "Run graph",
    "Usar caso de cobrança": "Use billing example",
    "Estado tipado": "Typed state",
    "Execution log": "Execution log",
    "Execute o grafo para visualizar cada transição.":
      "Run the graph to see each transition.",
    "Aprovação humana necessária": "Human approval required",
    Aprovar: "Approve",
    Rejeitar: "Reject",
    "Workflow finalizado ·": "Workflow complete ·",
    "Rascunho aprovado. Nenhuma mensagem foi enviada: o adapter externo está desconectado.":
      "Draft approved. No message was sent: the external adapter is disconnected.",
    "Rascunho rejeitado. O estado está pronto para revisão; nenhuma ação externa ocorreu.":
      "Draft rejected. The state is ready for review; no external action was taken.",
    Tool: "Tool",
    valid: "valid",
    suporte: "support",
    "STEP_LIMIT: execução interrompida após 8 passos.":
      "STEP_LIMIT: execution stopped after 8 steps.",
    "INVALID_TICKET: descreva o ticket antes de executar.":
      "INVALID_TICKET: describe the ticket before running the workflow.",
    "última mudança": "last change",
    "resposta baseada no resultado da tool": "answer based on the tool result",
    "Recomendo acionar a triagem de incidente, preservar logs e validar o último deploy. O status exibido é sintético.":
      "I recommend starting incident triage, preserving logs, and checking the latest deployment. The displayed status is synthetic.",
    "Recomendo conferir os identificadores da cobrança no sistema interno antes de qualquer ajuste. Nenhuma ação externa foi executada.":
      "I recommend checking the billing identifiers in the internal system before making any adjustments. No external action was taken.",
    "Recomendo consultar o guia inicial e detalhar o resultado esperado. Nenhuma ação externa foi executada.":
      "I recommend consulting the getting-started guide and describing the expected outcome. No external action was taken.",
    approved: "approved",
    rejected: "rejected",
    pending: "pending",
    "/": "/",
    ")": ")",
    ":": ":",
    "[": "[",
    "]": "]",
    ms: "ms",
    "·": "·",
  },
  es: {
    "Falha no workflow.": "Error en el flujo.",
    "Stateful support graph": "Grafo de soporte con estado",
    "Máquina de estados TypeScript inspirada em LangGraph; nenhum modelo ou framework externo é chamado.":
      "Máquina de estados en TypeScript inspirada en LangGraph; no se llama a ningún modelo ni framework externo.",
    "Ticket de suporte": "Ticket de soporte",
    "Injetar uma falha transitória na tool":
      "Inyectar un fallo transitorio en la herramienta",
    "Executar grafo": "Ejecutar grafo",
    "Usar caso de cobrança": "Usar ejemplo de facturación",
    "Estado tipado": "Estado tipado",
    "Execution log": "Registro de ejecución",
    "Execute o grafo para visualizar cada transição.":
      "Ejecuta el grafo para ver cada transición.",
    "Aprovação humana necessária": "Se requiere aprobación humana",
    Aprovar: "Aprobar",
    Rejeitar: "Rechazar",
    "Workflow finalizado ·": "Flujo finalizado ·",
    "Rascunho aprovado. Nenhuma mensagem foi enviada: o adapter externo está desconectado.":
      "Borrador aprobado. No se envió ningún mensaje: el adaptador externo está desconectado.",
    "Rascunho rejeitado. O estado está pronto para revisão; nenhuma ação externa ocorreu.":
      "Borrador rechazado. El estado está listo para revisión; no se realizó ninguna acción externa.",
    Tool: "Herramienta",
    valid: "válido",
    suporte: "soporte",
    "STEP_LIMIT: execução interrompida após 8 passos.":
      "STEP_LIMIT: ejecución detenida tras 8 pasos.",
    "INVALID_TICKET: descreva o ticket antes de executar.":
      "INVALID_TICKET: describe el ticket antes de ejecutar el flujo.",
    "última mudança": "último cambio",
    "resposta baseada no resultado da tool":
      "respuesta basada en el resultado de la herramienta",
    "Recomendo acionar a triagem de incidente, preservar logs e validar o último deploy. O status exibido é sintético.":
      "Recomiendo iniciar la evaluación del incidente, conservar los logs y comprobar el último despliegue. El estado mostrado es sintético.",
    "Recomendo conferir os identificadores da cobrança no sistema interno antes de qualquer ajuste. Nenhuma ação externa foi executada.":
      "Recomiendo comprobar los identificadores de facturación en el sistema interno antes de realizar ajustes. No se ejecutó ninguna acción externa.",
    "Recomendo consultar o guia inicial e detalhar o resultado esperado. Nenhuma ação externa foi executada.":
      "Recomiendo consultar la guía inicial y detallar el resultado esperado. No se ejecutó ninguna acción externa.",
    approved: "aprobado",
    rejected: "rechazado",
    pending: "pendiente",
    "/": "/",
    ")": ")",
    ":": ":",
    "[": "[",
    "]": "]",
    ms: "ms",
    "·": "·",
  },
} satisfies Record<Lang, Record<string, string>>;

export function WorkflowDemo() {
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

  const [ticket, setTicket] = useState(
    "API retornando 500 após deploy; erro começou há 20 minutos.",
  );
  const [failTool, setFailTool] = useState(true);
  const [state, setState] = useState<SupportState | null>(null);
  const [logs, setLogs] = useState<string[]>([]);
  const [error, setError] = useState("");

  const run = () => {
    setError("");
    try {
      const workflow = runSupportWorkflow(ticket, failTool);
      setState(workflow.state);
      setLogs(workflow.logs);
    } catch (caught) {
      setState(null);
      setLogs([]);
      setError(
        caught instanceof Error ? caught.message : t["Falha no workflow."],
      );
    }
  };

  const approve = (approved: boolean) => {
    if (!state) return;
    const next = resolveApproval(state, approved);
    setState(next);
    setLogs((current) => [
      ...current,
      `${String(current.length + 1).padStart(2, "0")} · human_gate → ${next.approval.toUpperCase()}`,
    ]);
  };

  return (
    <DemoFrame
      title={t["Stateful support graph"]}
      description={
        t[
          "Máquina de estados TypeScript inspirada em LangGraph; nenhum modelo ou framework externo é chamado."
        ]
      }
    >
      <div className="grid gap-7 lg:grid-cols-[1fr_0.9fr]">
        <div>
          <FieldLabel htmlFor="workflow-ticket">
            {t["Ticket de suporte"]}
          </FieldLabel>
          <textarea
            id="workflow-ticket"
            className={`${inputClass} min-h-28`}
            value={ticket}
            onChange={(event) => setTicket(event.target.value)}
            maxLength={1000}
          />
          <label className="mt-4 flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={failTool}
              onChange={(event) => setFailTool(event.target.checked)}
              className="h-4 w-4 accent-primary"
            />{" "}
            {t["Injetar uma falha transitória na tool"]}
          </label>
          <div className="mt-5 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={run}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
            >
              <Play className="h-4 w-4" /> {t["Executar grafo"]}
            </button>
            <button
              type="button"
              className={secondaryButtonClass}
              onClick={() =>
                setTicket(
                  "Recebi uma fatura duplicada e preciso entender a cobrança.",
                )
              }
            >
              {t["Usar caso de cobrança"]}
            </button>
          </div>
          {error && (
            <p
              role="alert"
              className="mt-4 rounded-xl border border-accent/40 p-3 font-mono text-xs text-accent"
            >
              {tr(error)}
            </p>
          )}
          {state && (
            <div className="mt-6 rounded-2xl border border-border bg-background p-5">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-primary">
                <GitBranch className="h-4 w-4" /> {t["Estado tipado"]}
              </div>
              <pre className="mt-4 overflow-auto whitespace-pre-wrap break-words font-mono text-xs text-muted-foreground">
                {JSON.stringify(
                  state,
                  (_key, value: unknown) =>
                    typeof value === "string" ? tr(value) : value,
                  2,
                )}
              </pre>
            </div>
          )}
        </div>
        <div>
          <div className="rounded-2xl border border-border bg-background p-5">
            <h3 className="font-display font-bold">{t["Execution log"]}</h3>
            <ol className="mt-4 space-y-3">
              {logs.length === 0 ? (
                <li className="text-sm text-muted-foreground">
                  {t["Execute o grafo para visualizar cada transição."]}
                </li>
              ) : (
                logs.map((log, index) => (
                  <li
                    key={`${tr(log)}-${index}`}
                    className="border-l border-primary/40 pl-3 font-mono text-xs leading-relaxed text-muted-foreground"
                  >
                    {tr(log)}
                  </li>
                ))
              )}
            </ol>
          </div>
          {state?.approval === "pending" && (
            <div className="mt-4 rounded-2xl border border-accent/40 bg-accent/5 p-5">
              <h3 className="flex items-center gap-2 font-display font-bold text-accent">
                <UserCheck className="h-5 w-5" />{" "}
                {t["Aprovação humana necessária"]}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {tr(state.draft)}
              </p>
              <div className="mt-4 flex gap-2">
                <button
                  type="button"
                  onClick={() => approve(true)}
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
                >
                  <Check className="h-4 w-4" /> {t["Aprovar"]}
                </button>
                <button
                  type="button"
                  onClick={() => approve(false)}
                  className={secondaryButtonClass}
                >
                  <X className="h-4 w-4" /> {t["Rejeitar"]}
                </button>
              </div>
            </div>
          )}
          {state && state.approval !== "pending" && (
            <div
              role="status"
              className={`mt-4 rounded-2xl border p-5 ${state.approval === "approved" ? "border-primary/40 bg-primary/5" : "border-accent/40 bg-accent/5"}`}
            >
              <p className="font-mono text-xs uppercase tracking-widest text-primary">
                {t["Workflow finalizado ·"]} {tr(state.approval)}
              </p>
              <p className="mt-3 text-sm text-muted-foreground">
                {state.approval === "approved"
                  ? t[
                      "Rascunho aprovado. Nenhuma mensagem foi enviada: o adapter externo está desconectado."
                    ]
                  : t[
                      "Rascunho rejeitado. O estado está pronto para revisão; nenhuma ação externa ocorreu."
                    ]}
              </p>
            </div>
          )}
        </div>
      </div>
    </DemoFrame>
  );
}
