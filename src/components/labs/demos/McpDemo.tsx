import { useLang } from "@/lib/i18n/use-lang";
import type { Lang } from "@/lib/i18n";
import { useState } from "react";
import { Play, ShieldCheck, TerminalSquare } from "lucide-react";
import {
  executeMcpTool,
  mcpPrompts,
  mcpResources,
  type AuditEvent,
  type McpScope,
  type McpTool,
} from "@/lib/labs/engines";
import {
  DemoFrame,
  FieldLabel,
  inputClass,
  secondaryButtonClass,
} from "../LabUI";

const examples: Record<McpTool, string> = {
  get_order: JSON.stringify({ orderId: "ORD-1001" }, null, 2),
  check_inventory: JSON.stringify({ sku: "SKU-DEMO-1" }, null, 2),
  get_service_status: JSON.stringify({ service: "api" }, null, 2),
};
const scopeLabels: { id: McpScope; label: string }[] = [
  { id: "read:orders", label: "read:orders" },
  { id: "read:inventory", label: "read:inventory" },
  { id: "read:services", label: "read:services" },
];

const copy = {
  pt: {
    "MCP request inspector": "MCP request inspector",
    "Executor local com políticas reais de validação; transporte MCP remoto não está configurado.":
      "Executor local com políticas reais de validação; transporte MCP remoto não está configurado.",
    "Tool na allowlist": "Tool na allowlist",
    get_order: "get_order",
    check_inventory: "check_inventory",
    get_service_status: "get_service_status",
    "Argumentos JSON": "Argumentos JSON",
    "Scopes do caller fictício": "Scopes do caller fictício",
    "Timeout (ms)": "Timeout (ms)",
    "Latência simulada (ms)": "Latência simulada (ms)",
    "Invocar tool": "Invocar tool",
    "Exemplo inválido": "Exemplo inválido",
    Response: "Response",
    "// Execute uma tool para inspecionar a resposta estruturada.":
      "// Execute uma tool para inspecionar a resposta estruturada.",
    Resources: "Resources",
    Prompts: "Prompts",
    "—": "—",
    "Audit log local (últimos 8 eventos)":
      "Audit log local (últimos 8 eventos)",
    Tool: "Tool",
    Resultado: "Resultado",
    Actor: "Actor",
    Duração: "Duração",
    Detalhe: "Detalhe",
    "Nenhum evento ainda.": "Nenhum evento ainda.",
    ms: "ms",
    "Template para resumir status sem executar ações":
      "Template para resumir status sem executar ações",
    "Escopo obrigatório: ": "Escopo obrigatório: ",
    "Argumentos inválidos.": "Argumentos inválidos.",
    "Execução excedeu ": "Execução excedeu ",
    "Pedido fictício não encontrado.": "Pedido fictício não encontrado.",
    "Use o formato ORD-0000": "Use o formato ORD-0000",
    "SKU inválido": "SKU inválido",
    valid: "valid",
    Latência: "Latência",
    allow: "allow",
    "/": "/",
    ")": ")",
    ":": ":",
    "[": "[",
    "]": "]",
  },
  en: {
    "MCP request inspector": "MCP request inspector",
    "Executor local com políticas reais de validação; transporte MCP remoto não está configurado.":
      "Local executor with enforced validation policies; remote MCP transport is not configured.",
    "Tool na allowlist": "Allowlisted tool",
    get_order: "get_order",
    check_inventory: "check_inventory",
    get_service_status: "get_service_status",
    "Argumentos JSON": "JSON arguments",
    "Scopes do caller fictício": "Simulated caller scopes",
    "Timeout (ms)": "Timeout (ms)",
    "Latência simulada (ms)": "Simulated latency (ms)",
    "Invocar tool": "Invoke tool",
    "Exemplo inválido": "Invalid example",
    Response: "Response",
    "// Execute uma tool para inspecionar a resposta estruturada.":
      "// Invoke a tool to inspect its structured response.",
    Resources: "Resources",
    Prompts: "Prompts",
    "—": "—",
    "Audit log local (últimos 8 eventos)": "Local audit log (last 8 events)",
    Tool: "Tool",
    Resultado: "Outcome",
    Actor: "Actor",
    Duração: "Duration",
    Detalhe: "Details",
    "Nenhum evento ainda.": "No events yet.",
    ms: "ms",
    "Template para resumir status sem executar ações":
      "Template for summarizing status without taking action",
    "Escopo obrigatório: ": "Required scope: ",
    "Argumentos inválidos.": "Invalid arguments.",
    "Execução excedeu ": "Execution exceeded ",
    "Pedido fictício não encontrado.": "Demo order not found.",
    "Use o formato ORD-0000": "Use the format ORD-0000",
    "SKU inválido": "Invalid SKU",
    valid: "valid",
    Latência: "Latency",
    allow: "allow",
    "/": "/",
    ")": ")",
    ":": ":",
    "[": "[",
    "]": "]",
  },
  es: {
    "MCP request inspector": "Inspector de solicitudes MCP",
    "Executor local com políticas reais de validação; transporte MCP remoto não está configurado.":
      "Ejecutor local con políticas de validación efectivas; el transporte MCP remoto no está configurado.",
    "Tool na allowlist": "Herramienta permitida",
    get_order: "get_order",
    check_inventory: "check_inventory",
    get_service_status: "get_service_status",
    "Argumentos JSON": "Argumentos JSON",
    "Scopes do caller fictício": "Permisos del solicitante simulado",
    "Timeout (ms)": "Tiempo de espera (ms)",
    "Latência simulada (ms)": "Latencia simulada (ms)",
    "Invocar tool": "Invocar herramienta",
    "Exemplo inválido": "Ejemplo no válido",
    Response: "Respuesta",
    "// Execute uma tool para inspecionar a resposta estruturada.":
      "// Invoca una herramienta para inspeccionar la respuesta estructurada.",
    Resources: "Recursos",
    Prompts: "Prompts",
    "—": "—",
    "Audit log local (últimos 8 eventos)":
      "Registro de auditoría local (últimos 8 eventos)",
    Tool: "Herramienta",
    Resultado: "Resultado",
    Actor: "Actor",
    Duração: "Duración",
    Detalhe: "Detalle",
    "Nenhum evento ainda.": "Aún no hay eventos.",
    ms: "ms",
    "Template para resumir status sem executar ações":
      "Plantilla para resumir el estado sin ejecutar acciones",
    "Escopo obrigatório: ": "Permiso requerido: ",
    "Argumentos inválidos.": "Argumentos no válidos.",
    "Execução excedeu ": "La ejecución superó ",
    "Pedido fictício não encontrado.": "No se encontró el pedido ficticio.",
    "Use o formato ORD-0000": "Usa el formato ORD-0000",
    "SKU inválido": "SKU no válido",
    valid: "válido",
    Latência: "Latencia",
    allow: "permitir",
    "/": "/",
    ")": ")",
    ":": ":",
    "[": "[",
    "]": "]",
  },
} satisfies Record<Lang, Record<string, string>>;

export function McpDemo() {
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

  const [tool, setTool] = useState<McpTool>("get_order");
  const [args, setArgs] = useState(examples.get_order);
  const [scopes, setScopes] = useState<McpScope[]>([
    "read:orders",
    "read:inventory",
    "read:services",
  ]);
  const [timeoutMs, setTimeoutMs] = useState(500);
  const [latencyMs, setLatencyMs] = useState(40);
  const [response, setResponse] = useState<unknown>(null);
  const [audit, setAudit] = useState<AuditEvent[]>([]);

  const execute = () => {
    let parsed: unknown;
    try {
      parsed = JSON.parse(args);
    } catch {
      parsed = args;
    }
    const result = executeMcpTool(tool, parsed, scopes, {
      timeoutMs,
      latencyMs,
    });
    setResponse(result.ok ? { data: result.data } : { error: result.error });
    setAudit((current) => [result.audit, ...current].slice(0, 8));
  };

  return (
    <DemoFrame
      title={t["MCP request inspector"]}
      description={
        t[
          "Executor local com políticas reais de validação; transporte MCP remoto não está configurado."
        ]
      }
    >
      <div className="grid gap-7 lg:grid-cols-2">
        <div>
          <FieldLabel htmlFor="mcp-tool">{t["Tool na allowlist"]}</FieldLabel>
          <select
            id="mcp-tool"
            className={inputClass}
            value={tool}
            onChange={(event) => {
              const value = event.target.value as McpTool;
              setTool(value);
              setArgs(examples[value]);
            }}
          >
            <option value="get_order">{t["get_order"]}</option>
            <option value="check_inventory">{t["check_inventory"]}</option>
            <option value="get_service_status">
              {t["get_service_status"]}
            </option>
          </select>
          <div className="mt-4">
            <FieldLabel htmlFor="mcp-args">{t["Argumentos JSON"]}</FieldLabel>
            <textarea
              id="mcp-args"
              spellCheck={false}
              className={`${inputClass} min-h-32 font-mono text-xs`}
              value={args}
              onChange={(event) => setArgs(event.target.value)}
              maxLength={2000}
            />
          </div>
          <fieldset className="mt-4">
            <legend className="mb-3 font-mono text-xs uppercase tracking-wider text-muted-foreground">
              {t["Scopes do caller fictício"]}
            </legend>
            <div className="flex flex-wrap gap-3">
              {scopeLabels.map((scope) => (
                <label
                  key={scope.id}
                  className="flex items-center gap-2 rounded-lg border border-border px-3 py-2 font-mono text-xs"
                >
                  <input
                    type="checkbox"
                    className="accent-primary"
                    checked={scopes.includes(scope.id)}
                    onChange={(event) =>
                      setScopes((current) =>
                        event.target.checked
                          ? [...current, scope.id]
                          : current.filter((item) => item !== scope.id),
                      )
                    }
                  />
                  {scope.label}
                </label>
              ))}
            </div>
          </fieldset>
          <div className="mt-4 grid grid-cols-2 gap-4">
            <div>
              <FieldLabel htmlFor="mcp-timeout">{t["Timeout (ms)"]}</FieldLabel>
              <input
                id="mcp-timeout"
                type="number"
                min="50"
                max="2000"
                className={inputClass}
                value={timeoutMs}
                onChange={(event) => setTimeoutMs(Number(event.target.value))}
              />
            </div>
            <div>
              <FieldLabel htmlFor="mcp-latency">
                {t["Latência simulada (ms)"]}
              </FieldLabel>
              <input
                id="mcp-latency"
                type="number"
                min="0"
                max="3000"
                className={inputClass}
                value={latencyMs}
                onChange={(event) => setLatencyMs(Number(event.target.value))}
              />
            </div>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={execute}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
            >
              <Play className="h-4 w-4" /> {t["Invocar tool"]}
            </button>
            <button
              type="button"
              className={secondaryButtonClass}
              onClick={() => {
                setTool("get_order");
                setArgs(JSON.stringify({ orderId: "INVALID" }, null, 2));
              }}
            >
              {t["Exemplo inválido"]}
            </button>
          </div>
        </div>
        <div>
          <div className="rounded-2xl border border-border bg-background p-4">
            <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-primary">
              <TerminalSquare className="h-4 w-4" /> {t["Response"]}
            </h3>
            <pre className="mt-3 min-h-40 overflow-auto whitespace-pre-wrap break-words font-mono text-xs text-muted-foreground">
              {response
                ? JSON.stringify(
                    response,
                    (_key, value: unknown) =>
                      typeof value === "string" ? tr(value) : value,
                    2,
                  )
                : t[
                    "// Execute uma tool para inspecionar a resposta estruturada."
                  ]}
            </pre>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-border p-4">
              <h3 className="text-sm font-semibold">{t["Resources"]}</h3>
              {mcpResources.map((resource) => (
                <p
                  key={resource.uri}
                  className="mt-2 break-all font-mono text-[10px] text-muted-foreground"
                >
                  {resource.uri}
                </p>
              ))}
            </div>
            <div className="rounded-xl border border-border p-4">
              <h3 className="text-sm font-semibold">{t["Prompts"]}</h3>
              {mcpPrompts.map((prompt) => (
                <p
                  key={prompt.name}
                  className="mt-2 font-mono text-[10px] text-muted-foreground"
                >
                  {prompt.name} {t["—"]} {tr(prompt.description)}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="mt-7 overflow-hidden rounded-2xl border border-border">
        <h3 className="flex items-center gap-2 border-b border-border p-4 font-display font-bold">
          <ShieldCheck className="h-4 w-4 text-primary" />{" "}
          {t["Audit log local (últimos 8 eventos)"]}
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-left font-mono text-xs">
            <thead className="bg-background text-muted-foreground">
              <tr>
                <th className="p-3">{t["Tool"]}</th>
                <th className="p-3">{t["Resultado"]}</th>
                <th className="p-3">{t["Actor"]}</th>
                <th className="p-3">{t["Duração"]}</th>
                <th className="p-3">{t["Detalhe"]}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {audit.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-4 text-muted-foreground">
                    {t["Nenhum evento ainda."]}
                  </td>
                </tr>
              ) : (
                audit.map((event) => (
                  <tr key={event.id}>
                    <td className="p-3">{event.tool}</td>
                    <td
                      className={`p-3 ${event.outcome === "ALLOW" ? "text-primary" : "text-accent"}`}
                    >
                      {tr(event.outcome)}
                    </td>
                    <td className="p-3">{event.actor}</td>
                    <td className="p-3">
                      {event.durationMs} {t["ms"]}
                    </td>
                    <td className="p-3 text-muted-foreground">
                      {tr(event.detail)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </DemoFrame>
  );
}
