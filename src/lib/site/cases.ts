import type { Lang } from "@/lib/i18n";
import { QA_PRODUCTION_LAB_URL } from "@/lib/site/contact";

type L = Record<Lang, string>;

export type Group = "professional" | "products" | "labs" | "concepts";
export type Domain = "ai" | "distributed" | "data" | "integration" | "reliability" | "fintech" | "saas" | "commerce" | "architecture";
export type Status = "experience" | "poc" | "live" | "repo" | "building" | "simulated" | "concept";

export type Case = {
  slug: string;
  title: string;
  /** Attribution, only when the owner confirmed it. */
  org?: string;
  group: Group;
  status: Status;
  domains: Domain[];
  /** Only technologies the owner or a public repository confirms. */
  stack: string[];
  summary: L;
  context?: L;
  role?: L;
  challenge?: L;
  approach?: L;
  /** Honest note about the limits of what is claimed. */
  caveat?: L;
  /** Logical flow, shown as a simple diagram only when sustained. */
  flow?: string[];
  tradeoffs?: L[];
  live?: string;
  repo?: string;
  lab?: string;
  featured?: boolean;
};

const GH = "https://github.com/ramonfullstack";

export const cases: Case[] = [
  // ——— Professional experience ———
  {
    slug: "dgt-rag-mcp",
    title: "RAG + MCP · Vehicle plate data",
    org: "DGT — Tecnologias e Soluções",
    group: "professional",
    status: "poc",
    domains: ["ai", "integration", "architecture"],
    stack: ["RAG", "MCP", "LLM"],
    featured: true,
    summary: {
      pt: "Linha de trabalho em desenvolvimento: uma aplicação que combina RAG e MCP para consultar informações relacionadas a placas de veículos.",
      en: "Work in progress: an application combining RAG and MCP to answer questions about vehicle plate-related information.",
      es: "Línea de trabajo en desarrollo: una aplicación que combina RAG y MCP para consultar información relacionada con matrículas de vehículos.",
    },
    context: {
      pt: "Iniciativa ligada ao período como Technical Lead na DGT. O escopo está em fase de prova de conceito.",
      en: "Initiative tied to the Technical Lead period at DGT. The scope is at proof-of-concept stage.",
      es: "Iniciativa vinculada al periodo como Technical Lead en DGT. El alcance está en fase de prueba de concepto.",
    },
    challenge: {
      pt: "Separar o que o modelo pode responder a partir de documentos recuperados do que precisa vir de uma ferramenta estruturada — com fronteiras claras de acesso.",
      en: "Separating what the model can answer from retrieved documents from what must come from a structured tool — with clear access boundaries.",
      es: "Separar lo que el modelo puede responder con documentos recuperados de lo que debe venir de una herramienta estructurada, con fronteras de acceso claras.",
    },
    approach: {
      pt: "RAG para contexto documental com citações; MCP para expor consultas estruturadas como tools tipadas, validadas e auditáveis.",
      en: "RAG for document context with citations; MCP to expose structured lookups as typed, validated and auditable tools.",
      es: "RAG para contexto documental con citas; MCP para exponer consultas estructuradas como tools tipadas, validadas y auditables.",
    },
    caveat: {
      pt: "POC em desenvolvimento. Não há integração oficial nem acesso a dados restritos alegados aqui.",
      en: "Proof of concept in development. No official integration or access to restricted data is claimed here.",
      es: "POC en desarrollo. No se afirma integración oficial ni acceso a datos restringidos.",
    },
    flow: ["Question", "Retriever", "LLM", "MCP tools", "Cited answer"],
    tradeoffs: [
      {
        pt: "Tools MCP dão contratos explícitos, mas cada uma exige validação, escopo e auditoria próprios.",
        en: "MCP tools give explicit contracts, but each one needs its own validation, scope and audit trail.",
        es: "Las tools MCP dan contratos explícitos, pero cada una exige validación, alcance y auditoría propios.",
      },
      {
        pt: "RAG reduz alucinação em perguntas documentais; dados estruturados não devem passar por embeddings.",
        en: "RAG reduces hallucination on document questions; structured data should not go through embeddings.",
        es: "RAG reduce la alucinación en preguntas documentales; los datos estructurados no deben pasar por embeddings.",
      },
    ],
  },
  {
    slug: "exxonmobil-pantheon",
    title: "Houston operation support",
    org: "Pantheon · ExxonMobil",
    group: "professional",
    status: "experience",
    domains: ["data", "integration"],
    stack: [],
    featured: true,
    summary: {
      pt: "Apoio remoto, a partir do Brasil, à operação de Houston. Contratado como Data Scientist e hoje atuando como Full Stack Developer.",
      en: "Remote support, from Brazil, for the Houston operation. Hired as a Data Scientist and now working as a Full Stack Developer.",
      es: "Soporte remoto, desde Brasil, a la operación de Houston. Contratado como Data Scientist y hoy trabajando como Full Stack Developer.",
    },
    context: {
      pt: "Atuação via Pantheon para a ExxonMobil, em time distribuído entre Brasil e Estados Unidos.",
      en: "Engagement through Pantheon for ExxonMobil, in a team distributed between Brazil and the United States.",
      es: "Trabajo a través de Pantheon para ExxonMobil, en un equipo distribuido entre Brasil y Estados Unidos.",
    },
    role: {
      pt: "Data Scientist → Full Stack Developer. Participou de um hackathon interno de duas semanas durante um período sem alocação.",
      en: "Data Scientist → Full Stack Developer. Took part in a two-week internal hackathon during a period between assignments.",
      es: "Data Scientist → Full Stack Developer. Participó en un hackathon interno de dos semanas durante un periodo sin asignación.",
    },
    caveat: {
      pt: "Produto, stack e resultados do hackathon não são divulgados aqui.",
      en: "The hackathon's product, stack and results are not disclosed here.",
      es: "El producto, el stack y los resultados del hackathon no se divulgan aquí.",
    },
  },
  {
    slug: "magalu-sre",
    title: "Site Reliability Engineering",
    org: "Magalu",
    group: "professional",
    status: "experience",
    domains: ["reliability", "commerce"],
    stack: [],
    featured: true,
    summary: {
      pt: "Experiência em SRE com foco em confiabilidade e operação de sistemas.",
      en: "SRE experience focused on system reliability and operations.",
      es: "Experiencia en SRE con foco en la fiabilidad y la operación de sistemas.",
    },
    challenge: {
      pt: "Manter serviços disponíveis e operáveis, tratando confiabilidade como requisito de engenharia, não como etapa final.",
      en: "Keeping services available and operable, treating reliability as an engineering requirement rather than a final step.",
      es: "Mantener los servicios disponibles y operables, tratando la fiabilidad como requisito de ingeniería y no como etapa final.",
    },
    caveat: {
      pt: "Métricas, stack e incidentes não são publicados.",
      en: "Metrics, stack and incidents are not published.",
      es: "No se publican métricas, stack ni incidentes.",
    },
  },
  {
    slug: "ecommerce-microservices",
    title: "Microservices e-commerce",
    group: "professional",
    status: "experience",
    domains: ["distributed", "commerce", "architecture"],
    stack: [".NET Core", "Java", "Kafka", "MongoDB"],
    featured: true,
    summary: {
      pt: "Plataforma de e-commerce baseada em microsserviços, com integração orientada a eventos.",
      en: "Microservices-based e-commerce platform with event-driven integration.",
      es: "Plataforma de e-commerce basada en microservicios, con integración orientada a eventos.",
    },
    challenge: {
      pt: "Coordenar serviços independentes em .NET Core e Java sem acoplamento síncrono entre domínios.",
      en: "Coordinating independent .NET Core and Java services without synchronous coupling between domains.",
      es: "Coordinar servicios independientes en .NET Core y Java sin acoplamiento síncrono entre dominios.",
    },
    approach: {
      pt: "Eventos via Kafka entre serviços e persistência documental em MongoDB por serviço.",
      en: "Kafka events between services and document persistence in MongoDB per service.",
      es: "Eventos vía Kafka entre servicios y persistencia documental en MongoDB por servicio.",
    },
    flow: ["Service (.NET Core)", "Kafka", "Service (Java)", "MongoDB"],
    tradeoffs: [
      {
        pt: "Eventos desacoplam deploys, mas trazem consistência eventual e exigem consumidores idempotentes.",
        en: "Events decouple deployments but bring eventual consistency and require idempotent consumers.",
        es: "Los eventos desacoplan despliegues, pero traen consistencia eventual y exigen consumidores idempotentes.",
      },
    ],
  },
  {
    slug: "almina-data-pipeline",
    title: "ALMINA Data Pipeline",
    group: "professional",
    status: "experience",
    domains: ["data"],
    stack: [],
    featured: true,
    summary: {
      pt: "Engenharia de pipeline de dados: ingestão, processamento e entrega de dados para consumo.",
      en: "Data pipeline engineering: ingesting, processing and delivering data for consumption.",
      es: "Ingeniería de pipeline de datos: ingesta, procesamiento y entrega de datos para su consumo.",
    },
    caveat: {
      pt: "Volume, SLA e resultados não são divulgados.",
      en: "Volume, SLA and results are not disclosed.",
      es: "No se divulgan volumen, SLA ni resultados.",
    },
  },
  {
    slug: "ess-orders-api",
    title: "ESS Orders API",
    group: "professional",
    status: "experience",
    domains: ["integration", "commerce"],
    stack: [],
    summary: {
      pt: "Desenho e desenvolvimento de uma API de pedidos e de suas integrações.",
      en: "Design and development of an orders API and its integrations.",
      es: "Diseño y desarrollo de una API de pedidos y sus integraciones.",
    },
  },
  {
    slug: "bigcommerce",
    title: "BigCommerce",
    group: "professional",
    status: "experience",
    domains: ["commerce", "integration"],
    stack: ["BigCommerce"],
    summary: {
      pt: "Desenvolvimento e integração envolvendo a plataforma BigCommerce.",
      en: "Development and integration work involving the BigCommerce platform.",
      es: "Desarrollo e integración con la plataforma BigCommerce.",
    },
  },
  {
    slug: "ods-oracle-flexcube",
    title: "ODS · Oracle FlexCube integration",
    group: "professional",
    status: "experience",
    domains: ["integration", "fintech"],
    stack: ["Oracle FlexCube"],
    summary: {
      pt: "Suporte a um sistema ODS corporativo e à sua integração com o Oracle FlexCube.",
      en: "Support for a corporate ODS system and its integration with Oracle FlexCube.",
      es: "Soporte a un sistema ODS corporativo y a su integración con Oracle FlexCube.",
    },
  },
  {
    slug: "web-monitor",
    title: "Web Monitor",
    group: "professional",
    status: "experience",
    domains: ["reliability"],
    stack: [],
    summary: {
      pt: "Manutenção e evolução de uma aplicação de monitoramento.",
      en: "Maintenance and evolution of a monitoring application.",
      es: "Mantenimiento y evolución de una aplicación de monitoreo.",
    },
  },

  // ——— Built products ———
  {
    slug: "releasecost-ai",
    title: "ReleaseCost AI",
    group: "products",
    status: "building",
    domains: ["ai", "data", "saas", "architecture", "reliability"],
    stack: [
      "Next.js 15",
      "FastAPI",
      "Python worker",
      "PostgreSQL",
      "pgvector",
      "Supabase",
      "Vercel",
    ],
    live: "https://releasecostai.vercel.app",
    repo: `${GH}/releasecostai`,
    featured: true,
    summary: {
      pt: "Plataforma multi-tenant para investigar custos de cloud com trilha de evidências, governança e fluxos de aprovação. O frontend está publicado na Vercel; API e autenticação de produção ainda estão em implantação.",
      en: "Multi-tenant platform for investigating cloud costs with evidence trails, governance and approval workflows. The frontend is deployed on Vercel; the production API and authentication are still being brought online.",
      es: "Plataforma multi-tenant para investigar costes cloud con evidencias, gobernanza y flujos de aprobación. El frontend está publicado en Vercel; la API y la autenticación de producción siguen en implementación.",
    },
    context: {
      pt: "Projeto autoral para conectar ingestão de custos, análise assistida, auditoria e decisões operacionais em um único fluxo multi-tenant.",
      en: "Original project connecting cost ingestion, assisted analysis, audit trails and operational decisions in one multi-tenant workflow.",
      es: "Proyecto propio que conecta ingesta de costes, análisis asistido, auditoría y decisiones operativas en un flujo multi-tenant.",
    },
    challenge: {
      pt: "Projetar uma base SaaS que preserve isolamento entre organizações enquanto reúne custos, investigações, conhecimento e aprovações, sem apresentar integrações simuladas como produção.",
      en: "Designing a SaaS foundation that isolates organizations while bringing together costs, investigations, knowledge and approvals without presenting simulated integrations as production.",
      es: "Diseñar una base SaaS que aísle organizaciones y reúna costes, investigaciones, conocimiento y aprobaciones sin presentar integraciones simuladas como producción.",
    },
    approach: {
      pt: "Monorepo pnpm + uv com Next.js, API FastAPI e worker Python; PostgreSQL com pgvector, migrations versionadas e políticas RLS forçadas para dados de tenant. A interface web está implantada na Vercel e o projeto Supabase de validação recebeu as migrations.",
      en: "A pnpm + uv monorepo with Next.js, a FastAPI service and a Python worker; PostgreSQL with pgvector, versioned migrations and forced RLS policies for tenant data. The web interface is deployed on Vercel and the Supabase validation project has the migrations applied.",
      es: "Monorepo pnpm + uv con Next.js, API FastAPI y worker Python; PostgreSQL con pgvector, migraciones versionadas y políticas RLS forzadas para datos de tenant. La interfaz web está desplegada en Vercel y el proyecto Supabase de validación tiene las migraciones aplicadas.",
    },
    flow: [
      "Web / BFF",
      "FastAPI",
      "PostgreSQL + RLS",
      "Outbox",
      "Python worker",
    ],
    caveat: {
      pt: "Estado verificado em 14/12/2026: a Vercel serve / e /dashboard com HTTP 200. A API ainda não está implantada, o proxy web retorna 503 sem API_BASE_URL e o login OIDC não foi configurado/validado. Ingestão AWS real, provider LLM real e execução do worker em runtime gerenciado permanecem pendentes; os caminhos atuais de ingestão e LLM usam fixture/MockProvider.",
      en: "Verified on 2026-12-14: Vercel serves / and /dashboard with HTTP 200. The API is not deployed yet, the web proxy returns 503 without API_BASE_URL, and OIDC login has not been configured or verified. Real AWS ingestion, a real LLM provider and a managed worker runtime remain pending; current ingestion and LLM paths use a fixture/MockProvider.",
      es: "Verificado el 14/12/2026: Vercel sirve / y /dashboard con HTTP 200. La API aún no está desplegada, el proxy web devuelve 503 sin API_BASE_URL y el inicio OIDC no está configurado ni validado. La ingesta real de AWS, un proveedor LLM real y un runtime gestionado para el worker siguen pendientes; los caminos actuales usan fixture/MockProvider.",
    },
  },
  {
    slug: "go-resilient-gateway",
    title: "Go Resilient Gateway",
    group: "products",
    status: "live",
    domains: ["distributed", "reliability", "architecture"],
    stack: ["Go", "Docker", "Prometheus"],
    live: "https://go-resilient-gateway.vercel.app",
    repo: `${GH}/go-resilient-gateway`,
    featured: true,
    summary: {
      pt: "Gateway HTTP em Go, só com a biblioteca padrão: retries com backoff exponencial e full jitter, circuit breaker, chaves de idempotência, rate limit e métricas Prometheus. Demo ao vivo.",
      en: "HTTP gateway in Go, standard library only: retries with exponential backoff and full jitter, a circuit breaker, idempotency keys, rate limiting and Prometheus metrics. Live demo.",
      es: "Gateway HTTP en Go, solo con la biblioteca estándar: reintentos con backoff exponencial y full jitter, circuit breaker, claves de idempotencia, rate limit y métricas Prometheus. Demo en vivo.",
    },
    context: {
      pt: "Projeto autoral, código aberto (MIT), com testes que rodam com o race detector, CI no GitHub Actions e imagem Docker distroless.",
      en: "Original open-source project (MIT), with tests run under the race detector, CI on GitHub Actions and a distroless Docker image.",
      es: "Proyecto propio de código abierto (MIT), con tests ejecutados con el race detector, CI en GitHub Actions e imagen Docker distroless.",
    },
    challenge: {
      pt: "Um upstream instável derruba quem depende dele: retries sem critério duplicam pagamentos, retries sincronizados sobrecarregam o serviço que está se recuperando e chamadas que ficam penduradas esgotam conexões.",
      en: "A flaky upstream takes its callers down with it: careless retries duplicate payments, synchronized retries overload a recovering service, and hanging calls exhaust connections.",
      es: "Un upstream inestable arrastra a quien depende de él: reintentos sin criterio duplican pagos, reintentos sincronizados sobrecargan al servicio que se recupera y las llamadas colgadas agotan conexiones.",
    },
    approach: {
      pt: "Só repete o que é seguro (métodos idempotentes ou POST com Idempotency-Key), espera com full jitter, abre o circuito após falhas consecutivas e responde 503 na hora, e guarda a primeira resposta de cada chave para reenviar a mesma resposta sem repetir o efeito. A demo roda cenários reais pelo mesmo código do gateway, numa função Go na Vercel, com relógio virtual e resultados reproduzíveis.",
      en: "It only retries what is safe (idempotent methods, or POST with an Idempotency-Key), waits with full jitter, opens the circuit after consecutive failures and answers 503 at once, and stores the first response for each key so a retry gets the same answer without repeating the effect. The demo runs real scenarios through the same gateway code, in a Go function on Vercel, on a virtual clock with reproducible results.",
      es: "Solo reintenta lo que es seguro (métodos idempotentes o POST con Idempotency-Key), espera con full jitter, abre el circuito tras fallos consecutivos y responde 503 de inmediato, y guarda la primera respuesta de cada clave para que un reintento reciba la misma respuesta sin repetir el efecto. La demo ejecuta escenarios reales con el mismo código del gateway, en una función Go en Vercel, con reloj virtual y resultados reproducibles.",
    },
    flow: ["Request ID", "Rate limit", "Idempotency", "Circuit breaker", "Retry + jitter", "Upstream"],
    tradeoffs: [
      {
        pt: "Bodies ficam em memória (com limite) para permitir replay no retry; em troca, não serve para streaming.",
        en: "Bodies are buffered (with a limit) so requests can be replayed on retry; the price is no streaming.",
        es: "Los bodies se guardan en memoria (con límite) para permitir el replay en el reintento; a cambio, no sirve para streaming.",
      },
      {
        pt: "Store de idempotência e rate limit em memória atendem uma instância; várias réplicas pediriam um store compartilhado, como Redis.",
        en: "The in-memory idempotency store and rate limiter fit one instance; several replicas would need a shared store such as Redis.",
        es: "El store de idempotencia y el rate limit en memoria sirven para una instancia; varias réplicas necesitarían un store compartido, como Redis.",
      },
    ],
    caveat: {
      pt: "Projeto de portfólio, não usado em produção por empresa. A demo na Vercel roda cenários roteirizados com upstream simulado; o binário do gateway roda via Docker ou go run.",
      en: "Portfolio project, not used in production by a company. The Vercel demo runs scripted scenarios against a simulated upstream; the gateway binary runs with Docker or go run.",
      es: "Proyecto de portafolio, no usado en producción por una empresa. La demo en Vercel ejecuta escenarios guionizados contra un upstream simulado; el binario del gateway corre con Docker o go run.",
    },
  },
  {
    slug: "sentinel-ai-platform",
    title: "SENTINEL AI",
    group: "products",
    status: "building",
    domains: ["ai", "reliability", "architecture"],
    stack: ["React", "TypeScript", "FastAPI", "Python", "LangGraph", "Vercel"],
    live: "https://sentinel-ai-platform-ramonfullstacks-projects.vercel.app",
    repo: `${GH}/sentinel-ai-platform`,
    featured: true,
    summary: {
      pt: "Plataforma de inteligência operacional para incidentes: dashboard e API para correlacionar sinais, investigar causas-raiz e propor remediações com aprovação humana.",
      en: "Operational intelligence for incidents: a dashboard and API to correlate signals, investigate root causes and propose remediations with human approval.",
      es: "Inteligencia operativa para incidentes: dashboard y API para correlacionar señales, investigar causas raíz y proponer remediaciones con aprobación humana.",
    },
    context: {
      pt: "Projeto autoral com interface React/Vite, API FastAPI e workflow multiagente LangGraph, implantados na Vercel.",
      en: "Original project with a React/Vite interface, FastAPI API and LangGraph multi-agent workflow, deployed on Vercel.",
      es: "Proyecto propio con interfaz React/Vite, API FastAPI y workflow multiagente LangGraph, desplegados en Vercel.",
    },
    approach: {
      pt: "Agentes analisam incidentes e evidências, geram hipóteses e planos de remediação; qualquer ação continua sujeita a aprovação humana.",
      en: "Agents analyze incidents and evidence, produce hypotheses and remediation plans; any action remains subject to human approval.",
      es: "Los agentes analizan incidentes y evidencias, generan hipótesis y planes de remediación; cualquier acción sigue sujeta a aprobación humana.",
    },
    caveat: {
      pt: "A implantação atual usa incidentes de demonstração e armazenamento em memória. O Client ID Google já está configurado na Vercel; ainda falta autorizar a origem do site e adicionar usuários de teste no Google Cloud. Até validar o fluxo, o acesso permanece protegido pelo Vercel SSO.",
      en: "The current deployment uses demo incidents and in-memory storage. The Google Client ID is configured in Vercel; the site origin and test users still need to be authorized in Google Cloud. Access remains behind Vercel SSO until the flow is verified.",
      es: "El despliegue actual usa incidentes de demostración y almacenamiento en memoria. El Client ID de Google ya está configurado en Vercel; aún falta autorizar el origen del sitio y añadir usuarios de prueba en Google Cloud. El acceso sigue protegido por Vercel SSO hasta validar el flujo.",
    },
  },
  {
    slug: "ramontraining",
    title: "RamonTraining",
    group: "products",
    status: "building",
    domains: ["saas"],
    stack: ["React", "TypeScript", "Supabase", "PostgreSQL"],
    featured: true,
    summary: {
      pt: "Produto autoral de treinamento: autenticação, assinaturas, catálogo e histórico de exercícios, progressão e adaptação de planos.",
      en: "Own training product: authentication, subscriptions, exercise catalog and history, progression and plan adaptation.",
      es: "Producto propio de entrenamiento: autenticación, suscripciones, catálogo e historial de ejercicios, progresión y adaptación de planes.",
    },
    approach: {
      pt: "Módulos de readiness/intelligence, calistenia com árvore de habilidades e um laboratório 3D, sobre Supabase e PostgreSQL.",
      en: "Readiness/intelligence modules, calisthenics with a skill tree and a 3D lab, on top of Supabase and PostgreSQL.",
      es: "Módulos de readiness/intelligence, calistenia con árbol de habilidades y un laboratorio 3D, sobre Supabase y PostgreSQL.",
    },
    caveat: {
      pt: "Nem todos os módulos estão publicados ou validados em produção.",
      en: "Not every module is published or validated in production.",
      es: "No todos los módulos están publicados ni validados en producción.",
    },
  },
  {
    slug: "gentask",
    title: "GenTask",
    group: "products",
    status: "live",
    domains: ["saas"],
    stack: ["TypeScript"],
    live: "https://gentask-bay.vercel.app",
    repo: `${GH}/gentask`,
    summary: {
      pt: "SaaS multi-tenant para gestão de tarefas, com Kanban, feed de atividades e etapas personalizáveis.",
      en: "Multi-tenant task management SaaS with a Kanban board, activity feed and customizable stages.",
      es: "SaaS multi-tenant de gestión de tareas, con tablero Kanban, feed de actividad y etapas personalizables.",
    },
  },
  {
    slug: "saas-whatsapp-multitenant",
    title: "SaaS WhatsApp Multitenant",
    group: "products",
    status: "repo",
    domains: ["saas", "integration"],
    stack: ["TypeScript", "Next.js", "NestJS", "Evolution API"],
    repo: `${GH}/saas-whatsapp-multitenant`,
    summary: {
      pt: "CRM multi-tenant para WhatsApp com Next.js, NestJS e integração Evolution API.",
      en: "Multi-tenant WhatsApp CRM built with Next.js and NestJS, integrated with the Evolution API.",
      es: "CRM multi-tenant para WhatsApp con Next.js, NestJS e integración con Evolution API.",
    },
  },
  {
    slug: "projeto-ia-full",
    title: "Projeto IA Full · AI Enterprise Hub",
    group: "products",
    status: "repo",
    domains: ["ai", "architecture"],
    stack: ["Python", "FastAPI", "RAG"],
    repo: `${GH}/projeto_ia_full`,
    summary: {
      pt: "Backend FastAPI multi-tenant com arquitetura hexagonal, agentes de IA e RAG.",
      en: "Multi-tenant FastAPI backend with hexagonal architecture, AI agents and RAG.",
      es: "Backend FastAPI multi-tenant con arquitectura hexagonal, agentes de IA y RAG.",
    },
  },
  {
    slug: "quarteto-mvp",
    title: "Quarteto MVP",
    group: "products",
    status: "live",
    domains: ["saas"],
    stack: ["TypeScript"],
    live: "https://quarteto-mvp.vercel.app",
    repo: `${GH}/quarteto-mvp`,
    summary: {
      pt: "Plataforma para músicas, letras e repertórios de quartetos, com upload de áudio.",
      en: "Platform for vocal quartets to manage songs, lyrics and repertoires, with audio uploads.",
      es: "Plataforma para gestionar canciones, letras y repertorios de cuartetos, con carga de audio.",
    },
  },
  {
    slug: "kosit-validator",
    title: "KoSIT Validator",
    group: "products",
    status: "live",
    domains: ["fintech", "integration"],
    stack: ["TypeScript"],
    live: "https://kosit-validator.vercel.app",
    repo: `${GH}/kosit_validator`,
    summary: {
      pt: "Validador e extrator de XML fiscal embutido em PDF, executado inteiramente no navegador.",
      en: "Validator and extractor for e-invoice XML embedded in PDFs, running entirely in the browser.",
      es: "Validador y extractor de XML fiscal incrustado en PDF, ejecutado íntegramente en el navegador.",
    },
  },
  {
    slug: "habit-quest",
    title: "Habit Quest",
    group: "products",
    status: "repo",
    domains: ["saas"],
    stack: ["TypeScript"],
    repo: `${GH}/habit-quest`,
    summary: {
      pt: "Aplicativo mobile offline para hábitos gamificados com XP, níveis e sequências.",
      en: "Offline-first mobile app for gamified habits, with XP, levels and streaks.",
      es: "App móvil offline para hábitos gamificados, con XP, niveles y rachas.",
    },
  },

  // ——— Labs & experiments ———
  ...(
    [
      ["rag", "Enterprise RAG Knowledge Assistant", ["ai", "data"], ["TypeScript", "RAG"], {
        pt: "Ingestão, retrieval híbrido, citações, fallback e avaliação — demo local no navegador.",
        en: "Ingestion, hybrid retrieval, citations, fallback and evaluation — local in-browser demo.",
        es: "Ingesta, retrieval híbrido, citas, fallback y evaluación — demo local en el navegador.",
      }],
      ["mcp", "MCP Operations Server", ["ai", "integration"], ["TypeScript", "MCP"], {
        pt: "Tools tipadas, resources, escopos, allowlist e auditoria — servidor MCP simulado e read-only.",
        en: "Typed tools, resources, scopes, allowlist and audit trail — simulated read-only MCP server.",
        es: "Tools tipadas, resources, alcances, allowlist y auditoría — servidor MCP simulado y de solo lectura.",
      }],
      ["pipeline", "AI Data Pipeline · Document Intelligence", ["ai", "data", "distributed"], ["TypeScript"], {
        pt: "Idempotência, retries com backoff, DLQ, checkpoint e replay com dados sintéticos.",
        en: "Idempotency, retries with backoff, DLQ, checkpoints and replay on synthetic data.",
        es: "Idempotencia, reintentos con backoff, DLQ, checkpoint y replay con datos sintéticos.",
      }],
      ["langgraph", "LangGraph Support Workflow", ["ai", "architecture"], ["TypeScript", "LangGraph"], {
        pt: "Estado tipado, roteamento condicional, tool calling e aprovação humana — fluxo simulado.",
        en: "Typed state, conditional routing, tool calling and human approval — simulated flow.",
        es: "Estado tipado, enrutamiento condicional, tool calling y aprobación humana — flujo simulado.",
      }],
      ["fintech", "FinTech Risk & Transaction Intelligence", ["fintech", "ai", "data"], ["TypeScript"], {
        pt: "Regras + anomalias, score explicável, alertas e trilha de auditoria com dados 100% sintéticos.",
        en: "Rules + anomalies, explainable score, alerts and audit trail on 100% synthetic data.",
        es: "Reglas + anomalías, score explicable, alertas y auditoría con datos 100% sintéticos.",
      }],
    ] as const
  ).map(
    ([lab, title, domains, stack, summary]): Case => ({
      slug: `lab-${lab}`,
      title,
      org: "Codertechlead · AI Engineering Labs",
      group: "labs",
      status: "simulated",
      domains: [...domains],
      stack: [...stack],
      summary,
      lab,
    }),
  ),
  {
    slug: "qa-production-lab",
    title: "QA Production Lab",
    org: "Codertechlead · AI Engineering Labs",
    group: "labs",
    status: "live",
    domains: ["ai", "reliability", "architecture"],
    stack: ["RAG", "Agents", "Observability"],
    live: QA_PRODUCTION_LAB_URL,
    summary: {
      pt: "Console/demo publicada para execuções de agentes, RAG e observabilidade. API desconectada, baselines determinísticos e retrieval lexical via dev adapter; nenhum provedor LLM configurado.",
      en: "Published console/demo for agent runs, RAG and observability. API disconnected, deterministic baselines and lexical retrieval through a dev adapter; no LLM provider configured.",
      es: "Consola/demo publicada para ejecuciones de agentes, RAG y observabilidad. API desconectada, baselines deterministas y recuperación léxica mediante un dev adapter; ningún proveedor LLM configurado.",
    },
    context: {
      pt: "Lab autoral com console publicada e acessível. A página atual mostra a API desconectada e a configuração da URL da API; a publicação da interface não comprova um backend operacional.",
      en: "Original lab with a published, accessible console. The current page shows a disconnected API and API URL configuration; publishing the interface does not establish an operational backend.",
      es: "Lab propio con una consola publicada y accesible. La página actual muestra la API desconectada y la configuración de la URL de la API; publicar la interfaz no demuestra un backend operativo.",
    },
    challenge: {
      pt: "Execuções de agentes falham em silêncio. Sem traces, avaliação e limites explícitos, não dá para dizer se uma resposta veio de contexto recuperado ou de um chute.",
      en: "Agent runs fail silently. Without traces, evaluation and explicit limits, you cannot tell whether an answer came from retrieved context or from a guess.",
      es: "Las ejecuciones de agentes fallan en silencio. Sin trazas, evaluación ni límites explícitos, no se puede decir si una respuesta vino de contexto recuperado o de una suposición.",
    },
    approach: {
      pt: "A demo apresenta modo baseline determinístico e retrieval lexical via dev adapter. A conexão com a API depende da configuração da sua URL; nenhum provedor LLM está configurado. O fluxo abaixo representa a proposta arquitetural, não uma operação de produção verificada.",
      en: "The demo presents deterministic baseline mode and lexical retrieval through a dev adapter. Connecting the API requires configuring its URL; no LLM provider is configured. The flow below represents the architectural proposal, not verified production operation.",
      es: "La demo presenta modo baseline determinista y recuperación léxica mediante un dev adapter. Conectar la API requiere configurar su URL; ningún proveedor LLM está configurado. El flujo siguiente representa la propuesta arquitectónica, no una operación de producción verificada.",
    },
    flow: ["Run", "RAG retrieval", "Agent steps", "Scores & traces", "Console"],
    tradeoffs: [
      {
        pt: "Baselines determinísticos são mais previsíveis e mais baratos de auditar que um LLM; perdem flexibilidade em perguntas abertas.",
        en: "Deterministic baselines are more predictable and cheaper to audit than an LLM; they lose flexibility on open questions.",
        es: "Los baselines deterministas son más predecibles y baratos de auditar que un LLM; pierden flexibilidad en preguntas abiertas.",
      },
      {
        pt: "Observabilidade primeiro: sem traces e avaliação, trocar para um LLM real só aumentaria a superfície de erro.",
        en: "Observability first: without traces and evaluation, swapping in a real LLM would only grow the error surface.",
        es: "Observabilidad primero: sin trazas ni evaluación, cambiar a un LLM real solo aumentaría la superficie de error.",
      },
    ],
    caveat: {
      pt: "Console/demo publicada, com API desconectada. Os agentes atuais são baselines determinísticos, com retrieval lexical via dev adapter e nenhum provedor LLM configurado. Não se afirma que o backend, agentes com LLM ou observabilidade de produção estejam operacionais.",
      en: "Published console/demo with API disconnected. Current agents are deterministic baselines, with lexical retrieval through a dev adapter and no LLM provider configured. No operational backend, LLM-powered agents or production observability is claimed.",
      es: "Consola/demo publicada, con API desconectada. Los agentes actuales son baselines deterministas, con recuperación léxica mediante un dev adapter y ningún proveedor LLM configurado. No se afirma que el backend, los agentes con LLM ni la observabilidad de producción estén operativos.",
    },
  },
  {
    slug: "clean-architecture-cqrs",
    title: "Clean Architecture + CQRS",
    group: "labs",
    status: "repo",
    domains: ["architecture"],
    stack: ["C#", ".NET"],
    repo: `${GH}/clean_architecture_crqs_net`,
    summary: {
      pt: "Implementação prática de Clean Architecture e CQRS no ecossistema .NET.",
      en: "Hands-on implementation of Clean Architecture and CQRS in the .NET ecosystem.",
      es: "Implementación práctica de Clean Architecture y CQRS en el ecosistema .NET.",
    },
  },
  {
    slug: "etl-data",
    title: "ETL Data",
    group: "labs",
    status: "repo",
    domains: ["data"],
    stack: ["C#", "Entity Framework"],
    repo: `${GH}/ETLData`,
    summary: {
      pt: "Pipeline de extração de API e carga de dados com Entity Framework.",
      en: "API extraction and data loading pipeline built with Entity Framework.",
      es: "Pipeline de extracción desde API y carga de datos con Entity Framework.",
    },
  },
  {
    slug: "processor-db",
    title: "Processor DB",
    group: "labs",
    status: "repo",
    domains: ["reliability", "data"],
    stack: ["TypeScript", "MySQL", "PostgreSQL"],
    repo: `${GH}/processor-db`,
    summary: {
      pt: "Console web para monitorar e encerrar processos MySQL e PostgreSQL com auditoria.",
      en: "Web console to monitor and terminate MySQL and PostgreSQL processes, with an audit trail.",
      es: "Consola web para monitorear y finalizar procesos de MySQL y PostgreSQL, con auditoría.",
    },
  },
  {
    slug: "voulki-test",
    title: "Voulki Test",
    group: "labs",
    status: "repo",
    domains: ["architecture"],
    stack: ["C#", ".NET", "Next.js", "Docker"],
    repo: `${GH}/voulkitest`,
    summary: {
      pt: "Gestão de usuários full stack em .NET e Next.js, com validação e deploy em Docker.",
      en: "Full stack user management in .NET and Next.js, with validation and Docker deployment.",
      es: "Gestión de usuarios full stack en .NET y Next.js, con validación y despliegue en Docker.",
    },
  },
  {
    slug: "agro-brasil",
    title: "Agro Brasil",
    group: "labs",
    status: "repo",
    domains: ["fintech"],
    stack: ["Python", "FastAPI"],
    repo: `${GH}/agro-brasil-test`,
    summary: {
      pt: "API FastAPI para simulação de seguros com regras de risco e precificação configurável.",
      en: "FastAPI service for insurance quotes, with risk rules and configurable pricing.",
      es: "API FastAPI para simular seguros, con reglas de riesgo y precios configurables.",
    },
  },
  {
    slug: "project-kadara",
    title: "Project Kadara",
    group: "labs",
    status: "repo",
    domains: ["architecture"],
    stack: ["C#", "ASP.NET Core"],
    repo: `${GH}/ProjectKadaraDotnet`,
    summary: {
      pt: "Web API em ASP.NET Core para reservas de apartamentos e evolução arquitetural.",
      en: "ASP.NET Core Web API for apartment bookings, built to explore architectural evolution.",
      es: "Web API en ASP.NET Core para reservas de apartamentos y evolución arquitectónica.",
    },
  },

  // ——— Concepts / in progress ———
  {
    slug: "rota-do-aporte",
    title: "Rota do Aporte · GPS do Investidor",
    group: "concepts",
    status: "concept",
    domains: ["fintech", "data"],
    stack: [],
    summary: {
      pt: "Conceito de produto FinTech para consolidar e acompanhar investimentos.",
      en: "FinTech product concept for consolidating and tracking investments.",
      es: "Concepto de producto FinTech para consolidar y seguir inversiones.",
    },
    caveat: {
      pt: "Integrações com B3 e Open Finance são planejadas, não implementadas em produção.",
      en: "B3 and Open Finance integrations are planned, not implemented in production.",
      es: "Las integraciones con B3 y Open Finance están planificadas, no implementadas en producción.",
    },
  },
  {
    slug: "a2go-travel",
    title: "A2Go Travel",
    group: "concepts",
    status: "building",
    domains: ["saas"],
    stack: [],
    summary: {
      pt: "SaaS de planejamento de viagens e rotas, em desenvolvimento.",
      en: "Travel and route planning SaaS, in development.",
      es: "SaaS de planificación de viajes y rutas, en desarrollo.",
    },
    caveat: {
      pt: "Produto em desenvolvimento; sem operação pública.",
      en: "Product in development; not publicly operating.",
      es: "Producto en desarrollo; sin operación pública.",
    },
  },
  {
    slug: "devlaunch",
    title: "DevLaunch",
    group: "concepts",
    status: "concept",
    domains: ["saas", "ai"],
    stack: [],
    summary: {
      pt: "Conceito de plataforma de aprendizagem por projetos, com avaliação de código, trilhas e portfólio.",
      en: "Concept for a project-based learning platform with code review, learning tracks and portfolios.",
      es: "Concepto de plataforma de aprendizaje por proyectos, con evaluación de código, rutas y portafolio.",
    },
  },
];

export const GROUPS: Group[] = ["professional", "products", "labs", "concepts"];
export const DOMAINS: Domain[] = ["ai", "distributed", "data", "integration", "reliability", "fintech", "saas", "commerce", "architecture"];

export function allStacks(list: Case[] = cases): string[] {
  const count = new Map<string, number>();
  for (const c of list) for (const s of c.stack) count.set(s, (count.get(s) ?? 0) + 1);
  return [...count.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([s]) => s);
}

export type CaseFilter = { group?: string; domain?: string; stack?: string; q?: string };

export function filterCases(lang: Lang, f: CaseFilter, list: Case[] = cases): Case[] {
  const q = f.q?.trim().toLowerCase() ?? "";
  return list.filter((c) => {
    if (f.group && c.group !== f.group) return false;
    if (f.domain && !c.domains.includes(f.domain as Domain)) return false;
    if (f.stack && !c.stack.includes(f.stack)) return false;
    if (q) {
      const hay = [c.title, c.org ?? "", c.summary[lang], c.stack.join(" ")].join(" ").toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

export function getCase(slug: string): Case | undefined {
  return cases.find((c) => c.slug === slug);
}
