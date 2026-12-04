import { z } from "zod";

// All engines in this module run locally. They intentionally use deterministic,
// dependency-free adapters so the portfolio demos never imply external AI calls.

export type SourceDocument = {
  id: string;
  title: string;
  source: string;
  content: string;
};

export type DocumentChunk = SourceDocument & { chunkId: string; text: string; chunkIndex: number };
export type Retrieval = DocumentChunk & {
  score: number;
  vectorScore: number;
  keywordScore: number;
};

export const demoCorpus: SourceDocument[] = [
  {
    id: "ferias",
    title: "Política de férias — documento público de demonstração",
    source: "demo://rh/politica-de-ferias.md",
    content:
      "As férias devem ser solicitadas com pelo menos 30 dias de antecedência no portal de RH. O gestor aprova o período em até cinco dias úteis. Em caso de conflito de agenda, a equipe combina uma alternativa antes da aprovação.",
  },
  {
    id: "incidentes",
    title: "Guia de resposta a incidentes — documento público de demonstração",
    source: "demo://engenharia/resposta-a-incidentes.md",
    content:
      "Incidentes críticos exigem um responsável pelo incidente e comunicação a cada 30 minutos. Primeiro interrompa o impacto, depois preserve evidências e registre uma linha do tempo. O postmortem sem culpados deve ser concluído em cinco dias úteis.",
  },
  {
    id: "deploy",
    title: "Política de deploy — documento público de demonstração",
    source: "demo://engenharia/politica-de-deploy.md",
    content:
      "Deploys ocorrem de segunda a quinta-feira, das 9h às 17h. Toda mudança precisa de revisão, testes automatizados e plano de rollback. Mudanças de banco usam expand e contract para manter compatibilidade entre versões.",
  },
  {
    id: "seguranca",
    title: "Gestão de acesso — documento público de demonstração",
    source: "demo://seguranca/gestao-de-acesso.md",
    content:
      "Acessos seguem menor privilégio e autenticação multifator. Revisões trimestrais removem permissões sem uso. Chaves devem ficar em um gerenciador de segredos e nunca no código, em documentos ou no frontend.",
  },
];

const normalize = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();
const stopwords = new Set([
  "a",
  "o",
  "e",
  "de",
  "da",
  "do",
  "das",
  "dos",
  "para",
  "por",
  "com",
  "em",
  "um",
  "uma",
  "qual",
  "quais",
  "é",
  "the",
  "is",
  "are",
  "to",
  "of",
  "and",
]);
const tokens = (value: string) =>
  (normalize(value).match(/[a-z0-9]+/g) ?? []).filter(
    (token) => token.length > 2 && !stopwords.has(token),
  );
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

export function chunkDocument(document: SourceDocument, maxLength = 320): DocumentChunk[] {
  const clean = document.content.replace(/\s+/g, " ").trim().slice(0, 20_000);
  if (!clean) return [];
  const chunks: DocumentChunk[] = [];
  for (let start = 0, index = 0; start < clean.length; index += 1) {
    let end = Math.min(start + maxLength, clean.length);
    if (end < clean.length) {
      const boundary = clean.lastIndexOf(" ", end);
      if (boundary > start + 80) end = boundary;
    }
    chunks.push({
      ...document,
      chunkId: `${document.id}:${index}`,
      text: clean.slice(start, end).trim(),
      chunkIndex: index,
    });
    start = end;
  }
  return chunks;
}

function hashText(value: string) {
  let hash = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

export function localEmbedding(value: string, dimensions = 48) {
  const vector = Array<number>(dimensions).fill(0);
  for (const token of tokens(value)) {
    const hash = hashText(token);
    const index = hash % dimensions;
    vector[index] = (vector[index] ?? 0) + ((hash & 1) === 0 ? 1 : -1);
  }
  const magnitude = Math.sqrt(vector.reduce((sum, item) => sum + item * item, 0)) || 1;
  return vector.map((item) => item / magnitude);
}

function cosine(left: number[], right: number[]) {
  return left.reduce((sum, value, index) => sum + value * (right[index] ?? 0), 0);
}

export function detectPromptInjection(value: string) {
  return /(ignore (all |previous )?(instructions|rules)|reveal (the )?(system|prompt)|ignore (as )?(instru|regras)|revel[ae]r? (o )?(prompt|sistema)|system prompt)/i.test(
    value,
  );
}

export function sanitizeQuery(value: string) {
  return value
    .split(/\r?\n/)
    .filter((line) => !detectPromptInjection(line))
    .join(" ")
    .replace(/[<>]/g, "")
    .trim()
    .slice(0, 500);
}

export function retrieveChunks(
  documents: SourceDocument[],
  rawQuery: string,
  options: { topK?: number; hybrid?: boolean; rerank?: boolean } = {},
) {
  const topK = clamp(Math.round(options.topK ?? 3), 1, 5);
  const query = sanitizeQuery(rawQuery);
  const queryTokens = new Set(tokens(query));
  const queryVector = localEmbedding(query);
  const candidates = documents
    .flatMap((document) => chunkDocument(document))
    .map((chunk) => {
      // Titles are retrieval metadata too; ignoring them loses strong domain signals.
      const searchableText = `${chunk.title} ${chunk.text}`;
      const chunkTokens = tokens(searchableText);
      const overlap = chunkTokens.filter((token) => queryTokens.has(token)).length;
      const keywordScore = queryTokens.size === 0 ? 0 : Math.min(1, overlap / queryTokens.size);
      const vectorScore = Math.max(0, cosine(queryVector, localEmbedding(searchableText)));
      const hybrid = options.hybrid ?? true;
      // Local hash vectors have no semantic training, so lexical evidence must dominate.
      const base = hybrid ? vectorScore * 0.25 + keywordScore * 0.75 : keywordScore;
      const exactBoost = (options.rerank ?? true) ? Math.min(0.24, overlap * 0.06) : 0;
      return { ...chunk, vectorScore, keywordScore, score: base + exactBoost };
    });
  return candidates.sort((left, right) => right.score - left.score).slice(0, topK);
}

export function answerWithContext(
  documents: SourceDocument[],
  rawQuery: string,
  options: { topK?: number; hybrid?: boolean; rerank?: boolean } = {},
) {
  const injectionDetected = detectPromptInjection(rawQuery);
  const query = sanitizeQuery(rawQuery);
  const results = query ? retrieveChunks(documents, query, options) : [];
  const best = results[0];
  if (!best || best.score < 0.22 || best.keywordScore === 0) {
    return {
      answer: "Não encontrei contexto suficiente no corpus para responder com segurança.",
      results,
      injectionDetected,
      fallback: true,
    };
  }
  return {
    answer: `Com base nas fontes recuperadas: ${best.text}`,
    results,
    injectionDetected,
    fallback: false,
  };
}

export function evaluateRetrieval(documents: SourceDocument[], topK = 3) {
  const cases = [
    { query: "Qual é a antecedência para pedir férias?", relevant: "ferias" },
    { query: "Quando deve ser feito o postmortem?", relevant: "incidentes" },
    { query: "Quais dias são permitidos para deploy?", relevant: "deploy" },
    { query: "Com que frequência os acessos são revisados?", relevant: "seguranca" },
  ];
  const evaluated = cases.map((testCase) => {
    const results = retrieveChunks(documents, testCase.query, { topK, hybrid: true, rerank: true });
    const hits = results.filter((result) => result.id === testCase.relevant).length;
    return { ...testCase, precision: hits / topK, recall: Math.min(1, hits), hit: hits > 0 };
  });
  return {
    cases: evaluated,
    precision: evaluated.reduce((sum, item) => sum + item.precision, 0) / evaluated.length,
    recall: evaluated.reduce((sum, item) => sum + item.recall, 0) / evaluated.length,
  };
}

// MCP-like local executor: intentionally read-only and not a network MCP server.
export const mcpTools = ["get_order", "check_inventory", "get_service_status"] as const;
export type McpTool = (typeof mcpTools)[number];
export type McpScope = "read:orders" | "read:inventory" | "read:services";
export type AuditEvent = {
  id: string;
  tool: string;
  outcome: string;
  actor: string;
  durationMs: number;
  detail: string;
};

const orders: Record<
  string,
  { id: string; customer: string; status: string; total: number; currency: string }
> = {
  "ORD-1001": {
    id: "ORD-1001",
    customer: "Cliente Fictício A",
    status: "shipped",
    total: 249.9,
    currency: "BRL",
  },
  "ORD-1002": {
    id: "ORD-1002",
    customer: "Cliente Fictício B",
    status: "processing",
    total: 89.9,
    currency: "BRL",
  },
};

const toolArguments = {
  get_order: z.object({ orderId: z.string().regex(/^ORD-\d{4}$/, "Use o formato ORD-0000") }),
  check_inventory: z.object({ sku: z.string().regex(/^SKU-[A-Z0-9-]{2,20}$/, "SKU inválido") }),
  get_service_status: z.object({ service: z.enum(["api", "payments", "search"]) }),
};

const requiredScope: Record<McpTool, McpScope> = {
  get_order: "read:orders",
  check_inventory: "read:inventory",
  get_service_status: "read:services",
};

export function executeMcpTool(
  tool: string,
  args: unknown,
  scopes: McpScope[],
  options: { timeoutMs?: number; latencyMs?: number } = {},
) {
  const started = Date.now();
  const audit = (
    outcome: string,
    detail: string,
  ): { ok: false; error: { code: string; message: string }; audit: AuditEvent } => ({
    ok: false,
    error: { code: outcome, message: detail },
    audit: {
      id: crypto.randomUUID(),
      tool,
      outcome,
      actor: "demo-user",
      durationMs: Date.now() - started,
      detail,
    },
  });
  if (!(mcpTools as readonly string[]).includes(tool))
    return audit("NOT_ALLOWED", "Ferramenta fora da allowlist read-only.");
  const typedTool = tool as McpTool;
  const scope = requiredScope[typedTool];
  if (!scopes.includes(scope)) return audit("FORBIDDEN", `Escopo obrigatório: ${scope}`);
  const parsed = toolArguments[typedTool].safeParse(args);
  if (!parsed.success)
    return audit("INVALID_ARGUMENTS", parsed.error.issues[0]?.message ?? "Argumentos inválidos.");
  const timeoutMs = clamp(options.timeoutMs ?? 500, 50, 2_000);
  const latencyMs = Math.max(0, options.latencyMs ?? 0);
  if (latencyMs > timeoutMs) return audit("TIMEOUT", `Execução excedeu ${timeoutMs} ms.`);
  let data: Record<string, string | number> = {};
  if (typedTool === "get_order") {
    const input = parsed.data as { orderId: string };
    const order = orders[input.orderId];
    if (!order) return audit("NOT_FOUND", "Pedido fictício não encontrado.");
    data = order;
  } else if (typedTool === "check_inventory") {
    const input = parsed.data as { sku: string };
    data = { sku: input.sku, available: input.sku.endsWith("0") ? 0 : 12, warehouse: "CD-DEMO" };
  } else {
    const input = parsed.data as { service: string };
    data = {
      service: input.service,
      status: input.service === "payments" ? "degraded" : "operational",
      synthetic: "true",
    };
  }
  return {
    ok: true as const,
    data,
    audit: {
      id: crypto.randomUUID(),
      tool: typedTool,
      outcome: "ALLOW",
      actor: "demo-user",
      durationMs: Date.now() - started,
      detail: `scope=${scope}`,
    },
  };
}

export const mcpResources = [
  { uri: "ops://catalog/tools", description: "Catálogo público fictício das tools read-only" },
  { uri: "ops://services/status", description: "Snapshot sintético de saúde dos serviços" },
];
export const mcpPrompts = [
  { name: "incident_summary", description: "Template para resumir status sem executar ações" },
];

// Document pipeline simulation with bounded retries and an inspectable DLQ.
export type PipelineInput = {
  externalId: string;
  text: string;
  invalid?: boolean;
  transientFailures?: number;
};
export type PipelineStage = {
  externalId: string;
  stage: string;
  status: string;
  correlationId: string;
  attempt: number;
  detail: string;
};
export type PipelineResult = {
  events: PipelineStage[];
  persisted: { externalId: string; category: string; hash: string }[];
  dlq: { externalId: string; reason: string; correlationId: string }[];
  metrics: {
    processed: number;
    duplicates: number;
    retries: number;
    latencyMs: number;
    throughputPerSecond: number;
  };
};

export function contentHash(value: string) {
  return hashText(normalize(value).replace(/\s+/g, " ").trim()).toString(16).padStart(8, "0");
}

export function runDocumentPipeline(inputs: PipelineInput[]): PipelineResult {
  const started = typeof performance !== "undefined" ? performance.now() : Date.now();
  const events: PipelineStage[] = [];
  const persisted: PipelineResult["persisted"] = [];
  const dlq: PipelineResult["dlq"] = [];
  const seen = new Set<string>();
  let duplicates = 0;
  let retries = 0;
  const capped = inputs.slice(0, 25);
  for (const input of capped) {
    const correlationId = `corr-${contentHash(`${input.externalId}:${input.text}`)}`;
    const emit = (stage: string, status: string, detail: string, attempt = 1) =>
      events.push({ externalId: input.externalId, stage, status, correlationId, attempt, detail });
    if (
      !input.externalId.trim() ||
      input.externalId.length > 40 ||
      input.text.length > 20_000 ||
      input.invalid ||
      !input.text.trim()
    ) {
      emit("validate", "DLQ", "Payload inválido; erro permanente sem retry");
      dlq.push({
        externalId: input.externalId || "(sem id)",
        reason: "Payload inválido",
        correlationId,
      });
      continue;
    }
    const normalized = normalize(input.text).replace(/\s+/g, " ").trim();
    const idempotencyKey = `${input.externalId}:${contentHash(normalized)}`;
    emit("validate", "OK", "Schema e limites validados");
    emit("normalize", "OK", `hash=${contentHash(normalized)}`);
    if (seen.has(idempotencyKey)) {
      duplicates += 1;
      emit("deduplicate", "DUPLICATE", "Chave de idempotência já persistida");
      continue;
    }
    const transientFailures = clamp(input.transientFailures ?? 0, 0, 3);
    let attempt = 1;
    while (attempt <= transientFailures && attempt <= 3) {
      const exhausted = transientFailures >= 3 && attempt === 3;
      emit(
        "enrich",
        exhausted ? "ERROR" : "RETRY",
        `Falha transitória; backoff=${120 * 2 ** (attempt - 1)} ms`,
        attempt,
      );
      attempt += 1;
    }
    retries += Math.min(transientFailures, 2);
    if (transientFailures >= 3) {
      emit("enrich", "DLQ", "Retries esgotados após 3 tentativas", 3);
      dlq.push({
        externalId: input.externalId,
        reason: "Falha transitória persistente",
        correlationId,
      });
      continue;
    }
    const category = /fatura|pagamento|boleto/.test(normalized)
      ? "financeiro"
      : /erro|incidente|falha/.test(normalized)
        ? "suporte"
        : "geral";
    emit("enrich", "OK", `Tentativa ${attempt}; enriquecimento local concluído`, attempt);
    emit("classify", "OK", `Categoria=${category}`, attempt);
    seen.add(idempotencyKey);
    persisted.push({ externalId: input.externalId, category, hash: contentHash(normalized) });
    emit("persist", "OK", `Checkpoint salvo; key=${idempotencyKey}`, attempt);
  }
  const elapsed = Math.max(
    1,
    (typeof performance !== "undefined" ? performance.now() : Date.now()) - started,
  );
  return {
    events,
    persisted,
    dlq,
    metrics: {
      processed: persisted.length,
      duplicates,
      retries,
      latencyMs: Math.round(elapsed * 100) / 100,
      throughputPerSecond: Math.round((capped.length / elapsed) * 1000 * 100) / 100,
    },
  };
}

export function reprocessDlqItem(item: PipelineInput): PipelineResult {
  return runDocumentPipeline([{ ...item, invalid: false, transientFailures: 0 }]);
}

// Typed support workflow inspired by graph orchestration, with no LangChain import.
export type SupportState = {
  ticket: string;
  category: "incident" | "billing" | "general";
  toolResult: string;
  draft: string;
  retries: number;
  steps: number;
  approval: "pending" | "approved" | "rejected";
};

export function classifyTicket(ticket: string): SupportState["category"] {
  const normalized = normalize(ticket);
  if (/erro|500|indispon|incidente|falha|deploy/.test(normalized)) return "incident";
  if (/fatura|pagamento|cobranca|boleto|reembolso/.test(normalized)) return "billing";
  return "general";
}

export function runSupportWorkflow(ticket: string, failToolOnce = false) {
  const safeTicket = ticket.trim().slice(0, 1_000);
  const state: SupportState = {
    ticket: safeTicket,
    category: classifyTicket(safeTicket),
    toolResult: "",
    draft: "",
    retries: 0,
    steps: 0,
    approval: "pending",
  };
  const logs: string[] = [];
  const transition = (message: string) => {
    state.steps += 1;
    if (state.steps > 8) throw new Error("STEP_LIMIT: execução interrompida após 8 passos.");
    logs.push(`${String(state.steps).padStart(2, "0")} · ${message}`);
  };
  if (!safeTicket) throw new Error("INVALID_TICKET: descreva o ticket antes de executar.");
  transition(`classify → category=${state.category}`);
  transition(
    `conditional_route → ${state.category === "incident" ? "incident_path" : state.category === "billing" ? "billing_path" : "knowledge_path"}`,
  );
  if (failToolOnce) {
    state.retries += 1;
    transition("tool_call → transient error; retry=1");
  }
  state.toolResult =
    state.category === "incident"
      ? "status=synthetic_degraded; última mudança=demo-deploy"
      : state.category === "billing"
        ? "kb=fatura_em_duplicidade_demo"
        : "kb=guia_inicial_demo";
  transition(`tool_call → ${state.toolResult}`);
  state.draft =
    state.category === "incident"
      ? "Recomendo acionar a triagem de incidente, preservar logs e validar o último deploy. O status exibido é sintético."
      : state.category === "billing"
        ? "Recomendo conferir os identificadores da cobrança no sistema interno antes de qualquer ajuste. Nenhuma ação externa foi executada."
        : "Recomendo consultar o guia inicial e detalhar o resultado esperado. Nenhuma ação externa foi executada.";
  transition("draft → resposta baseada no resultado da tool");
  transition("human_gate → WAITING_APPROVAL");
  return { state, logs };
}

export function resolveApproval(state: SupportState, approved: boolean) {
  return { ...state, approval: approved ? ("approved" as const) : ("rejected" as const) };
}

// Synthetic transaction scoring. These are teaching rules, not financial advice.
export const transactionSchema = z.object({
  amount: z.coerce.number().positive().max(1_000_000),
  hour: z.coerce.number().int().min(0).max(23),
  country: z.enum(["BR", "US", "PT", "OTHER"]),
  channel: z.enum(["online", "card", "transfer"]),
  velocity: z.coerce.number().int().min(0).max(100),
  averageAmount: z.coerce.number().min(0).max(1_000_000),
});
export type TransactionInput = z.infer<typeof transactionSchema>;
export type RiskResult = {
  score: number;
  decision: "allow" | "review" | "block";
  factors: { name: string; points: number; explanation: string }[];
  audit: string;
};

export function scoreTransaction(input: TransactionInput): RiskResult {
  const factors: RiskResult["factors"] = [];
  if (input.amount >= 2_000)
    factors.push({
      name: "high_amount",
      points: 28,
      explanation: "Valor igual ou superior a BRL 2.000.",
    });
  else if (input.amount >= 800)
    factors.push({
      name: "elevated_amount",
      points: 14,
      explanation: "Valor igual ou superior a BRL 800.",
    });
  if (input.hour <= 5)
    factors.push({ name: "unusual_hour", points: 16, explanation: "Horário entre 00h e 05h." });
  if (input.country === "OTHER")
    factors.push({
      name: "unusual_country",
      points: 24,
      explanation: "País fora da allowlist geográfica didática.",
    });
  if (input.channel === "online" && input.amount >= 1_000)
    factors.push({
      name: "online_high_value",
      points: 10,
      explanation: "Canal online com valor elevado.",
    });
  if (input.velocity >= 5)
    factors.push({
      name: "velocity",
      points: 22,
      explanation: "Cinco ou mais transações na última hora.",
    });
  if (input.averageAmount > 0) {
    const ratio = input.amount / input.averageAmount;
    if (ratio >= 5)
      factors.push({
        name: "profile_deviation",
        points: 26,
        explanation: `Valor ${ratio.toFixed(1)}× acima da média do perfil sintético.`,
      });
    else if (ratio >= 3)
      factors.push({
        name: "profile_deviation",
        points: 14,
        explanation: `Valor ${ratio.toFixed(1)}× acima da média do perfil sintético.`,
      });
  }
  const score = clamp(
    factors.reduce((sum, factor) => sum + factor.points, 0),
    0,
    100,
  );
  const decision = score >= 70 ? "block" : score >= 40 ? "review" : "allow";
  return {
    score,
    decision,
    factors,
    audit: `rules=v1-demo | score=${score} | decision=${decision} | synthetic=true`,
  };
}
