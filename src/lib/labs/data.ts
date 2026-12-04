export type LabSlug = "rag" | "mcp" | "pipeline" | "langgraph" | "fintech";

export type InterviewQuestion = { question: string; answer: string };
export type LabDecision = { title: string; decision: string; tradeoff: string };

export type LabProject = {
  slug: LabSlug;
  index: string;
  title: string;
  shortTitle: string;
  englishTitle: string;
  tagline: string;
  description: string;
  businessValue: string;
  status: "Demo funcional";
  mode: "Simulado";
  integrationNote: string;
  stack: string[];
  architecture: { name: string; detail: string }[];
  decisions: LabDecision[];
  exampleInput: string;
  exampleOutput: string;
  failures: { scenario: string; behavior: string }[];
  deepDive: { title: string; text: string }[];
  interview: InterviewQuestion[];
};

export const labs: LabProject[] = [
  {
    slug: "rag",
    index: "01",
    title: "Enterprise RAG Knowledge Assistant",
    shortTitle: "RAG Knowledge Assistant",
    englishTitle: "Enterprise RAG Knowledge Assistant",
    tagline: "Respostas rastreáveis, retrieval híbrido e recusa segura.",
    description:
      "Assistente de conhecimento com ingestão local de documentos, chunking, metadados, busca lexical e vetorial determinística, reranking e citações. A resposta é extractiva: nenhum LLM é chamado nesta demo.",
    businessValue:
      "Reduz o tempo de busca em bases internas e torna a origem de cada resposta auditável. O lab demonstra os limites de retrieval, avaliação e segurança antes de conectar modelos e infraestrutura externos.",
    status: "Demo funcional",
    mode: "Simulado",
    integrationNote:
      "Embeddings hash e resposta extractiva locais. LLM, embeddings externos e vector database: integração pendente.",
    stack: ["TypeScript", "React", "PDF.js", "Hybrid Retrieval", "Hash Embeddings", "Adapters"],
    architecture: [
      { name: "Fontes", detail: "Corpus demo, Markdown, texto, PDF ou URL pública com CORS" },
      { name: "Ingestão", detail: "Limites, parsing, normalização, chunks e metadados" },
      { name: "Índices", detail: "Vetores hash locais + tokens lexicais em memória" },
      { name: "Retrieval", detail: "Fusão híbrida, top-k, reranking e threshold" },
      { name: "Resposta", detail: "Extração fundamentada, citações ou fallback" },
      { name: "Avaliação", detail: "Precision@k e recall@k em casos rotulados" },
    ],
    decisions: [
      {
        title: "Retrieval híbrido",
        decision:
          "Combina similaridade de cosseno com sobreposição lexical e permite desligar a fusão.",
        tradeoff:
          "Vetores hash são didáticos e não capturam semântica como embeddings treinados; a vantagem é zero dependência e reprodutibilidade.",
      },
      {
        title: "Resposta extractiva",
        decision: "Retorna o trecho recuperado com fonte em vez de gerar linguagem livre.",
        tradeoff:
          "Menos fluidez, mas elimina alucinação generativa na demo e deixa a fundamentação verificável.",
      },
      {
        title: "Defesa em camadas",
        decision:
          "Detecta instruções de injection, trata documentos como dados e exige score mínimo.",
        tradeoff:
          "Regras reduzem ataques conhecidos, não substituem isolamento, políticas e testes adversariais contínuos.",
      },
    ],
    exampleInput: "Pergunta: Qual é o prazo para solicitar férias? · topK=3 · busca híbrida ativa",
    exampleOutput:
      "Resposta extractiva + citação [1] da política de férias + score e chunk recuperado.",
    failures: [
      {
        scenario: "Pergunta sem contexto",
        behavior:
          "Fallback explícito: “Não encontrei contexto suficiente”; nenhuma resposta é inventada.",
      },
      {
        scenario: "Prompt injection",
        behavior:
          "A instrução é sinalizada e removida da consulta; conteúdo documental nunca vira comando executável.",
      },
      {
        scenario: "PDF inválido, URL sem CORS ou payload grande",
        behavior:
          "Ingestão abortada com erro legível; limites de 1 MB, 10 páginas e 20 mil caracteres.",
      },
    ],
    deepDive: [
      {
        title: "Escalabilidade",
        text: "Em produção, ingestão e indexação seriam assíncronas, com object storage, fila, embeddings versionados e índice ANN. O adapter local isola essa substituição da UI e do contrato de retrieval.",
      },
      {
        title: "Segurança",
        text: "Conteúdo é dado não confiável. Uma versão real precisa ACL por chunk, filtros de tenant antes do retrieval, DLP, varredura de arquivos e avaliação adversarial. Nenhum texto recebido é executado como código.",
      },
      {
        title: "Custos",
        text: "Os maiores custos reais seriam embeddings, tokens de geração e armazenamento vetorial. Cache por hash, batching, chunking estável e reranking apenas dos melhores candidatos reduzem gasto.",
      },
      {
        title: "Observabilidade",
        text: "Métricas recomendadas: latência por etapa, taxa de fallback, recall@k, cobertura de citações e drift do corpus. A demo expõe scores e avaliação local, sem enviar telemetria.",
      },
    ],
    interview: [
      {
        question: "Por que combinar busca vetorial e keyword?",
        answer:
          "Keyword preserva termos exatos, siglas e identificadores; vetores ajudam em paráfrases. A fusão reduz pontos cegos, mas exige normalização de scores e avaliação por conjunto rotulado.",
      },
      {
        question: "Como você avaliaria um RAG além da aparência da resposta?",
        answer:
          "Separaria retrieval e geração. Medirei precision@k, recall@k e MRR no retrieval; depois faithfulness, cobertura das citações e taxa de recusa correta na resposta, com conjuntos por domínio e regressões.",
      },
      {
        question: "Como tratar prompt injection em documentos?",
        answer:
          "Documentos são dados, nunca instruções privilegiadas. Aplico ACL, sanitização, separação de instruções e contexto, ferramentas com menor privilégio, allowlists e testes adversariais. Não dependo apenas de um prompt dizendo para ignorar ataques.",
      },
      {
        question: "Quando o sistema deve recusar uma resposta?",
        answer:
          "Quando o score e a cobertura não atingem o threshold validado, quando não há permissão sobre as fontes ou quando as evidências são conflitantes. O threshold deve ser calibrado pelo custo de falso positivo do domínio.",
      },
    ],
  },
  {
    slug: "mcp",
    index: "02",
    title: "MCP Operations Server",
    shortTitle: "MCP Operations Server",
    englishTitle: "MCP Operations Server",
    tagline: "Ferramentas tipadas, escopos e auditoria sem operações destrutivas.",
    description:
      "Simulador local do contrato de um servidor MCP com tools, resources e prompts. Consulta pedidos, estoque e status fictícios com validação, scopes, allowlist, timeout e trilha de auditoria.",
    businessValue:
      "Mostra como expor operações internas a agentes com fronteiras explícitas de autorização e contratos previsíveis, sem transformar um modelo em usuário privilegiado.",
    status: "Demo funcional",
    mode: "Simulado",
    integrationNote:
      "Executor e transporte MCP são simulados no navegador. Servidor MCP remoto e identidade OAuth: integração pendente.",
    stack: ["TypeScript", "Zod", "MCP Concepts", "Scopes", "Audit Log", "Timeouts"],
    architecture: [
      { name: "MCP Client", detail: "Seleciona tool/resource e envia argumentos" },
      { name: "Schema", detail: "Validação Zod e allowlist de operações" },
      { name: "Policy", detail: "Escopos read:orders, read:inventory e read:services" },
      { name: "Timeout", detail: "Orçamento de execução e erros estruturados" },
      { name: "Tools", detail: "Pedidos, estoque e health com dados fictícios" },
      { name: "Auditoria", detail: "Actor, operação, resultado e duração" },
    ],
    decisions: [
      {
        title: "Menor privilégio",
        decision:
          "Cada tool exige um scope específico e somente operações read-only estão na allowlist.",
        tradeoff: "Mais configuração inicial, mas reduz blast radius e facilita revisão de acesso.",
      },
      {
        title: "Contrato antes da execução",
        decision: "Argumentos passam por Zod antes de chegar ao handler.",
        tradeoff:
          "Duplica parte da tipagem estática em schemas de runtime, necessária porque entrada externa não é confiável.",
      },
      {
        title: "Transporte isolado",
        decision:
          "A demo executa o mesmo núcleo de política localmente, sem anunciar um endpoint remoto inexistente.",
        tradeoff:
          "Não prova interoperabilidade de rede; essa etapa exige o adapter MCP real e publicação separada.",
      },
    ],
    exampleInput: 'get_order · { orderId: "ORD-1001" } · scope read:orders',
    exampleOutput: "{ id, customer, status, total, currency } + evento ALLOW no audit log.",
    failures: [
      {
        scenario: "Scope ausente",
        behavior: "FORBIDDEN antes do handler; nenhum dado é retornado.",
      },
      {
        scenario: "Argumento inválido ou tool fora da allowlist",
        behavior: "INVALID_ARGUMENTS ou NOT_ALLOWED com detalhes seguros.",
      },
      {
        scenario: "Timeout ou pedido inexistente",
        behavior: "TIMEOUT ou NOT_FOUND; a falha também entra na auditoria.",
      },
    ],
    deepDive: [
      {
        title: "Client × server × tools × resources",
        text: "O client descobre e invoca capacidades; o server hospeda o contrato e aplica políticas. Tools são ações com argumentos; resources expõem dados endereçáveis; prompts são templates reutilizáveis. Um LLM pode escolher uma chamada, mas não define a autorização.",
      },
      {
        title: "Escalabilidade",
        text: "Handlers remotos devem ser stateless, com autenticação por chamada, limites por consumidor, cache somente para dados permitidos e conexões bounded aos sistemas internos.",
      },
      {
        title: "Segurança e custos",
        text: "Scopes são necessários, mas não suficientes: produção exige identidade verificada, autorização por recurso, proteção contra confused deputy, rate limiting e redaction. Custos vêm de chamadas downstream e logs, controlados por quotas e retenção.",
      },
      {
        title: "Observabilidade",
        text: "Auditoria registra metadados, não segredos. Correlação entre chamada MCP e sistemas internos, métricas por tool e taxa de negação permitem detectar abuso e regressões.",
      },
    ],
    interview: [
      {
        question: "Qual é a diferença entre MCP tool e resource?",
        answer:
          "Tool representa uma operação invocável com schema e efeitos possíveis; resource representa conteúdo endereçável para leitura. Na prática, ambos precisam de autorização, mas tools exigem cuidado adicional com side effects e idempotência.",
      },
      {
        question: "Onde a autorização deve morar?",
        answer:
          "No server e também no domínio downstream quando necessário. O client pode esconder ferramentas por UX, mas isso não é segurança. Cada chamada precisa validar identidade, scope e acesso ao recurso.",
      },
      {
        question: "Como impedir operações destrutivas?",
        answer:
          "Allowlist de tools read-only, ausência de credenciais de escrita, schemas restritos e políticas no backend. Neste lab não existe handler de escrita; remover scope na UI não é a defesa principal.",
      },
      {
        question: "Por que validar com Zod se o projeto usa TypeScript?",
        answer:
          "TypeScript desaparece em runtime e não valida JSON externo. Zod valida a fronteira e gera tipos alinhados ao contrato, reduzindo divergência entre compilação e execução.",
      },
    ],
  },
  {
    slug: "pipeline",
    index: "03",
    title: "AI Data Pipeline / Document Intelligence",
    shortTitle: "AI Document Pipeline",
    englishTitle: "AI Data Pipeline / Document Intelligence",
    tagline: "Ingestão assíncrona, idempotência, checkpoint e DLQ observáveis.",
    description:
      "Pipeline local com fila simulada, validação, normalização, deduplicação, enriquecimento, classificação, persistência em memória e DLQ. A UI executa lotes e injeta falhas para demonstrar retry, backoff e reprocessamento.",
    businessValue:
      "Torna o processamento documental reproduzível e recuperável, reduzindo duplicidade e perda silenciosa de registros em fluxos de dados e IA.",
    status: "Demo funcional",
    mode: "Simulado",
    integrationNote:
      "Fila, classificação e storage são in-memory. Workers, broker, modelo de classificação e banco persistente: integração pendente.",
    stack: ["TypeScript", "Async Jobs", "Idempotency", "Retry + Backoff", "DLQ", "Tracing"],
    architecture: [
      { name: "Input", detail: "Documentos sintéticos com id externo e payload" },
      { name: "Validate", detail: "Schema, tamanho e campos obrigatórios" },
      { name: "Normalize", detail: "Texto, datas e hash de idempotência" },
      { name: "Enrich + Classify", detail: "Regras locais de categoria e entidades" },
      { name: "Persist", detail: "Checkpoint e deduplicação em memória" },
      { name: "Retry / DLQ", detail: "Backoff, correlation ID e reprocessamento" },
    ],
    decisions: [
      {
        title: "Idempotência por chave",
        decision:
          "externalId + conteúdo normalizado formam a chave; duplicados concluídos não persistem novamente.",
        tradeoff:
          "A chave precisa ser estável; mudanças legítimas de versão exigem versionamento explícito.",
      },
      {
        title: "Retry seletivo",
        decision:
          "Somente falhas transitórias entram em retry com backoff; erros de validação vão direto à DLQ.",
        tradeoff:
          "Classificar corretamente os erros é essencial para não repetir falhas permanentes.",
      },
      {
        title: "Checkpoint por etapa",
        decision: "O estado concluído é mantido para reprocessar sem repetir trabalho válido.",
        tradeoff:
          "Mais estado para gerenciar; em produção exige transação/outbox para não divergir do side effect.",
      },
    ],
    exampleInput:
      "Lote de 6 documentos sintéticos · 1 duplicado · falha transitória no documento DOC-003",
    exampleOutput:
      "Eventos por etapa, métricas de latência/throughput, 1 duplicate e item recuperado após retry.",
    failures: [
      {
        scenario: "Documento inválido",
        behavior:
          "Vai diretamente para DLQ com correlation ID e motivo; pode ser corrigido e reprocessado.",
      },
      {
        scenario: "Timeout transitório",
        behavior: "Até duas novas tentativas com backoff de 120 ms × 2^n na demo.",
      },
      { scenario: "Duplicado", behavior: "Marcado como duplicate sem nova persistência." },
    ],
    deepDive: [
      {
        title: "Escalabilidade",
        text: "Em produção, partições por tenant/chave, consumers com concorrência limitada, backpressure e armazenamento transacional substituem a fila local. DLQ precisa de política de retenção e replay controlado.",
      },
      {
        title: "Segurança",
        text: "Payloads documentais exigem criptografia, tenant isolation, PII redaction nos logs e quotas. A demo usa apenas dados sintéticos e não envia arquivos para terceiros.",
      },
      {
        title: "Custos",
        text: "Deduplicação antes de enriquecimento evita gasto duplicado. Batching, concorrência adaptativa e retenção de checkpoints ajustam custo de computação e storage.",
      },
      {
        title: "Observabilidade",
        text: "Correlation ID acompanha cada tentativa; métricas incluem throughput, latência acumulada, retries, duplicados e DLQ. Em produção, traces distribuídos ligam fila, workers e persistência.",
      },
    ],
    interview: [
      {
        question: "Como garantir exactly-once?",
        answer:
          "Normalmente não se garante exactly-once de ponta a ponta; projeta-se at-least-once com consumidores idempotentes, chaves estáveis e transações/outbox. O efeito observado torna-se efetivamente único.",
      },
      {
        question: "Quando enviar para DLQ?",
        answer:
          "Após esgotar retries de erros transitórios ou imediatamente para erros permanentes como schema inválido. A DLQ precisa preservar payload, motivo, tentativas e correlation ID para replay seguro.",
      },
      {
        question: "O checkpoint elimina duplicados?",
        answer:
          "Não sozinho. Ele evita repetir etapas concluídas; a deduplicação precisa de chave de idempotência e escrita atômica no destino para cobrir crashes entre etapas.",
      },
      {
        question: "Como controlar backpressure?",
        answer:
          "Limitando in-flight jobs, concorrência e batch size; pausando consumo quando filas internas crescem; e observando lag. Retries precisam de jitter para evitar tempestade sincronizada.",
      },
    ],
  },
  {
    slug: "langgraph",
    index: "04",
    title: "LangChain / LangGraph Workflow",
    shortTitle: "LangGraph Support Workflow",
    englishTitle: "LangChain / LangGraph Workflow",
    tagline: "Estado tipado, roteamento condicional e aprovação humana.",
    description:
      "Workflow stateful local de triagem técnica com estado tipado, roteamento por categoria, tool calling simulado, retries, limite de passos e aprovação humana antes da resposta final. Não importa LangChain nem chama LLM.",
    businessValue:
      "Demonstra quando grafos explícitos ajudam a controlar fluxos de IA com decisões, interrupções e rastreabilidade, em vez de esconder regras em um prompt longo.",
    status: "Demo funcional",
    mode: "Simulado",
    integrationNote:
      "Classificação e tools são determinísticas. LangGraph, LangChain e modelos reais: integração pendente.",
    stack: [
      "TypeScript",
      "State Machine",
      "Conditional Routing",
      "HITL",
      "Tool Adapters",
      "Step Logs",
    ],
    architecture: [
      { name: "Typed State", detail: "Ticket, categoria, contexto, risco, retries e aprovação" },
      { name: "Classify", detail: "Regras locais substituem o adapter de LLM" },
      { name: "Route", detail: "Billing, incidente ou dúvida geral" },
      { name: "Tools", detail: "KB e status service com contratos restritos" },
      { name: "Human Gate", detail: "Pausa para aprovar ou editar resposta" },
      { name: "Finalize", detail: "Limites, logs e saída auditável" },
    ],
    decisions: [
      {
        title: "Grafo explícito",
        decision:
          "Cada transição atualiza um estado conhecido e emite log, com máximo de oito passos.",
        tradeoff:
          "Mais cerimônia que uma função linear, mas facilita retomada, inspeção e human-in-the-loop.",
      },
      {
        title: "LLM substituível",
        decision: "O classificador é uma regra local para deixar o comportamento reproduzível.",
        tradeoff:
          "Não prova qualidade de modelo nem integração com LangGraph; prova a máquina de estados e seus limites.",
      },
      {
        title: "Human-in-the-loop",
        decision: "Resposta aguarda aprovação humana antes de finalizar.",
        tradeoff:
          "Adiciona latência e operação humana, adequada quando o custo de erro supera o de revisão.",
      },
    ],
    exampleInput: "Ticket: “API retornando 500 após deploy; erro começou há 20 minutos.”",
    exampleOutput:
      "classify → route:incident → get_service_status → draft → WAITING_APPROVAL → approved.",
    failures: [
      {
        scenario: "Tool falha",
        behavior:
          "Uma nova tentativa local; se persistir, o fluxo registra degradação e não inventa status.",
      },
      {
        scenario: "Limite de execução",
        behavior: "STEP_LIMIT impede loops e devolve estado para investigação.",
      },
      {
        scenario: "Humano rejeita",
        behavior: "O rascunho retorna para revisão; nenhum envio externo ocorre.",
      },
    ],
    deepDive: [
      {
        title: "Onde LangChain ajuda",
        text: "Padroniza model adapters, tools e structured output; LangGraph adiciona estado, checkpoints e interrupções. Para regras determinísticas simples, funções TypeScript diretas são menores, mais fáceis de testar e têm menos dependências.",
      },
      {
        title: "Escalabilidade",
        text: "Workflows reais precisam checkpoints duráveis, execução assíncrona, idempotência por node e limites por tenant. Human gates não devem manter conexões HTTP abertas.",
      },
      {
        title: "Segurança e custos",
        text: "Tools usam menor privilégio e inputs validados; prompts e saídas não são comandos. Limites de tokens, passos e tool calls evitam loops caros. Esta demo não gera custo externo.",
      },
      {
        title: "Observabilidade",
        text: "Cada transição registra node, estado resumido, duração e tentativa. Em produção, traces conectam modelo e tools, com redaction de dados sensíveis.",
      },
    ],
    interview: [
      {
        question: "Quando LangGraph é melhor que uma função?",
        answer:
          "Quando há estado durável, ciclos controlados, múltiplos caminhos, retries ou pausas humanas. Para uma sequência determinística curta, uma função direta costuma ser mais simples e observável.",
      },
      {
        question: "Como evitar loops infinitos em agentes?",
        answer:
          "Orçamento de passos, tokens e tempo; contadores por tool; condições terminais explícitas; checkpoints e idempotência. O supervisor não deve confiar no modelo para decidir parar.",
      },
      {
        question: "O que deve entrar no estado do grafo?",
        answer:
          "Somente dados necessários às transições e à retomada, com schema versionado. Evito blobs desnecessários e segredos; referências externas podem substituir payloads grandes.",
      },
      {
        question: "Por que human-in-the-loop?",
        answer:
          "Para ações de alto impacto ou baixa confiança. A aprovação deve ser persistida como evento, com identidade e versão do rascunho, e não como um booleano volátil na memória.",
      },
    ],
  },
  {
    slug: "fintech",
    index: "05",
    title: "FinTech Risk & Transaction Intelligence",
    shortTitle: "FinTech Risk Intelligence",
    englishTitle: "FinTech Risk & Transaction Intelligence",
    tagline: "Regras explicáveis, anomalias e trilha de auditoria sintética.",
    description:
      "Motor local de score para transações 100% sintéticas. Combina regras determinísticas, distância do perfil histórico, explicações por fator, alertas e eventos de auditoria. Não é aconselhamento financeiro nem sistema de produção.",
    businessValue:
      "Demonstra como transformar sinais de risco em decisões revisáveis, com explicabilidade e auditoria, sem apresentar uma heurística didática como modelo financeiro validado.",
    status: "Demo funcional",
    mode: "Simulado",
    integrationNote:
      "Regras e desvio sobre a média locais. Feature store, modelo validado, streaming e case management: integração pendente.",
    stack: [
      "TypeScript",
      "Rules Engine",
      "Profile Deviation",
      "Explainability",
      "Risk Score",
      "Audit Trail",
    ],
    architecture: [
      { name: "Transactions", detail: "Eventos sintéticos com valor, país, canal e horário" },
      { name: "Validation", detail: "Limites e schema antes do cálculo" },
      { name: "Features", detail: "Valor, desvio do perfil, país, canal e velocity" },
      { name: "Rules + Anomaly", detail: "Score aditivo e fatores explicáveis" },
      { name: "Decision", detail: "Allow, review ou block didático" },
      { name: "Audit", detail: "Versão das regras, inputs e explicação" },
    ],
    decisions: [
      {
        title: "Explicabilidade primeiro",
        decision: "Cada ponto do score vem de uma regra nomeada ou desvio estatístico visível.",
        tradeoff:
          "O modelo é simples e não representa desempenho real; em troca, cada decisão é reproduzível e testável.",
      },
      {
        title: "Thresholds explícitos",
        decision: "0–39 allow, 40–69 review e 70–100 block neste lab.",
        tradeoff:
          "Thresholds reais exigem validação por custo de erro, fairness, drift e política regulatória.",
      },
      {
        title: "Sem decisão autônoma real",
        decision: "A saída é apenas demonstrativa e não bloqueia dinheiro ou contas.",
        tradeoff:
          "Não avalia integração financeira; mantém o lab seguro e honesto quanto ao escopo.",
      },
    ],
    exampleInput:
      "BRL 2.450 · país BR · canal online · 03h · 5 transações na última hora · média BRL 180",
    exampleOutput:
      "Score alto com fatores “valor”, “horário”, “velocity” e “desvio do perfil”; decisão review/block e audit event.",
    failures: [
      {
        scenario: "Valor ou dados inválidos",
        behavior: "Validação impede cálculo e explica o campo inválido.",
      },
      {
        scenario: "Perfil sem histórico",
        behavior: "Desvio estatístico é omitido; regras disponíveis continuam explícitas.",
      },
      {
        scenario: "Score intermediário",
        behavior: "Review em vez de decisão extrema, com todos os fatores para um analista.",
      },
    ],
    deepDive: [
      {
        title: "Escalabilidade",
        text: "Uma arquitetura real usaria event streaming, feature store consistente entre treino e serving, agregações por janela e baixa latência. Modelos e regras seriam versionados com replay e shadow evaluation.",
      },
      {
        title: "Segurança e ética",
        text: "Dados financeiros exigem minimização, criptografia, RBAC e retenção controlada. Fairness, explicabilidade e contestação precisam fazer parte do desenho; a demo não usa pessoas ou transações reais.",
      },
      {
        title: "Custos",
        text: "O custo principal está em features em tempo real, armazenamento de eventos e revisão humana. Regras baratas podem filtrar casos antes de modelos mais caros, desde que o impacto em recall seja medido.",
      },
      {
        title: "Observabilidade",
        text: "Além de latência e erros, monitore taxa de alertas, distribuição do score, drift, falsos positivos e tempo de revisão. A trilha guarda versão das regras e fatores sem expor dados além da demo.",
      },
    ],
    interview: [
      {
        question: "Regras ou machine learning?",
        answer:
          "Regras são úteis para políticas conhecidas e explicabilidade; ML captura padrões mais complexos. Sistemas reais frequentemente combinam ambos, com validação temporal, monitoramento de drift e possibilidade de override auditado.",
      },
      {
        question: "Como escolher o threshold?",
        answer:
          "A partir do custo assimétrico de falsos positivos e negativos, capacidade de revisão e restrições regulatórias. Avalio curvas precision/recall por segmentos e períodos, não apenas accuracy.",
      },
      {
        question: "Por que accuracy é perigosa em fraude?",
        answer:
          "Com classes muito desbalanceadas, prever sempre “legítimo” pode ter accuracy alta e recall de fraude zero. Uso PR-AUC, recall em dado FPR, custo financeiro e análise por segmento.",
      },
      {
        question: "Como evitar data leakage?",
        answer:
          "Usar apenas informações disponíveis no momento da decisão, splits temporais, features point-in-time correct e revisão de agregados. Qualquer dado posterior à transação contamina a avaliação.",
      },
    ],
  },
];

export function getLab(slug: string) {
  return labs.find((lab) => lab.slug === slug);
}
