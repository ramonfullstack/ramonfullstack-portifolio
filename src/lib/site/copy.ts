import type { Lang } from "@/lib/i18n";
import type { Domain, Group, Status } from "./cases";
import { siteContent } from "./site-content";

type Copy = {
  meta: { workTitle: string; workDesc: string; caseFallback: string; caseNotFound: string };
  nav: { work: string; trajectory: string; qa: string };
  hero: { role: string; lead: string; work: string; cv: string; cvSubject: string };
  focus: { label: string; items: [string, string][] };
  remote: { label: string; title: string; lead: string; points: string[] };
  timeline: { label: string; title: string; lead: string; related: string };
  selected: { label: string; title: string; lead: string; all: string };
  proof: { label: string; title: string; lead: string; area: string; evidence: string; rows: { area: string; stack: string; slugs: string[] }[] };
  ai: { label: string; title: string; lead: string };
  qa: { label: string; title: string; lead: string; open: string; pending: string };
  work: {
    eyebrow: string; title: string; lead: string; search: string; searchPlaceholder: string;
    group: string; domain: string; stack: string; all: string; clear: string; results: (n: number) => string; empty: string;
    filters: string;
  };
  detail: {
    back: string; context: string; role: string; challenge: string; approach: string; stack: string;
    flow: string; flowNote: string; tradeoffs: string; limits: string; live: string; repo: string; repoPending: string;
    lab: string; maturity: string; domains: string; next: string; contact: string;
  };
  groups: Record<Group, [string, string]>;
  domains: Record<Domain, string>;
  status: Record<Status, string>;
};

const proofRows = (a: [string, string, string, string, string, string]) => [
  { area: a[0], stack: ".NET Core · Java · Kafka · MongoDB · RabbitMQ", slugs: ["ecommerce-microservices", "clean-architecture-cqrs", "project-kadara"] },
  { area: a[1], stack: "Python · Entity Framework · ETL", slugs: ["almina-data-pipeline", "etl-data", "lab-pipeline"] },
  { area: a[2], stack: "RAG · MCP · LLM · LangGraph", slugs: ["dgt-rag-mcp", "projeto-ia-full", "lab-rag", "lab-mcp"] },
  { area: a[3], stack: "APIs · BigCommerce · Oracle FlexCube · Evolution API", slugs: ["ess-orders-api", "bigcommerce", "ods-oracle-flexcube", "saas-whatsapp-multitenant"] },
  { area: a[4], stack: "SRE · Monitoring · MySQL · PostgreSQL", slugs: ["magalu-sre", "web-monitor", "processor-db"] },
  { area: a[5], stack: "React · TypeScript · Next.js · Supabase", slugs: ["ramontraining", "gentask", "kosit-validator"] },
];

const pt: Copy = {
  meta: {
    workTitle: "Portfólio de engenharia — Ramon Santos",
    workDesc: "Experiência profissional, produtos autorais, labs de IA e conceitos de Ramon Santos, organizados por maturidade, domínio e stack.",
    caseFallback: "Case de engenharia de software de Ramon Santos.",
    caseNotFound: "Case não encontrado — Ramon Santos",
  },
  nav: { work: "Portfólio", trajectory: "Trajetória", qa: "QA Lab" },
  hero: {
    role: "Senior Software Engineer — Backend & Full Stack — Technical Leadership",
    lead: "Engenharia de sistemas distribuídos, integrações, cloud, dados e AI engineering. Atuação internacional e 100% remota, do desenho da arquitetura à entrega em produção.",
    work: "Ver portfólio",
    cv: "Pedir CV",
    cvSubject: "Solicitação de CV — Ramon Santos",
  },
  focus: {
    label: "Áreas de atuação",
    items: [
      ["Arquitetura", "Fronteiras, contratos e evolução de sistemas."],
      ["Sistemas distribuídos", "Microsserviços, eventos e consistência."],
      ["Integrações", "APIs, plataformas e sistemas corporativos."],
      ["Cloud", "Ambientes cloud-native e multi-cloud."],
      ["Dados", "Pipelines, ETL e processamento."],
      ["AI engineering", "RAG, MCP, agentes e LLMOps."],
    ],
  },
  remote: {
    label: "Disponibilidade",
    title: "Aberto a oportunidades 100% remotas.",
    lead: "Para recrutadores e times internacionais: trabalho remoto a partir do Brasil, com experiência em equipes distribuídas entre fusos.",
    points: ["Senior · Staff · Lead", "Backend & Full Stack", "PT · EN · ES"],
  },
  timeline: {
    label: "Trajetória",
    title: "Trajetória profissional",
    lead: "Empresas e atuações confirmadas. Onde datas ou detalhes não são públicos, eles são omitidos.",
    related: "Ver case",
  },
  selected: {
    label: "Cases selecionados",
    title: "Experiência profissional em destaque",
    lead: "Sistemas distribuídos, dados, confiabilidade e IA — descritos no limite do que pode ser divulgado.",
    all: "Explorar todo o portfólio",
  },
  proof: {
    label: "Prova técnica",
    title: "Onde cada stack foi aplicada",
    lead: "Sem números inventados: cada domínio aponta para os cases e repositórios que o demonstram.",
    area: "Domínio",
    evidence: "Evidência",
    rows: proofRows(["Sistemas distribuídos", "Engenharia de dados", "AI engineering", "Integrações", "Confiabilidade", "Produto full stack"]),
  },
  ai: {
    label: "Especialização atual",
    title: "AI engineering, com honestidade técnica.",
    lead: "Cinco labs autorais com demos locais e simulação explícita, mais um Interview Lab para defender cada decisão.",
  },
  qa: {
    label: "QA Production Lab",
    title: "Console publicada para agentes, RAG e observabilidade.",
    lead: "Console/demo acessível, com API desconectada e configuração da URL da API disponível. Modo baseline determinístico, retrieval lexical via dev adapter e nenhum provedor LLM configurado — sem alegar backend ou observabilidade de produção operacionais.",
    open: "Abrir console",
    pending: "Deploy pendente",
  },
  work: {
    eyebrow: "Portfólio",
    title: "Trabalho, produtos e experimentos.",
    lead: "Organizado por maturidade: experiência profissional, produtos construídos, labs & experimentos e conceitos em andamento.",
    search: "Buscar",
    searchPlaceholder: "Buscar por nome, empresa ou tecnologia",
    group: "Maturidade",
    domain: "Domínio",
    stack: "Stack",
    all: "Todos",
    clear: "Limpar filtros",
    results: (n) => `${n} ${n === 1 ? "item" : "itens"}`,
    empty: "Nenhum item corresponde aos filtros.",
    filters: "Filtros",
  },
  detail: {
    back: "Portfólio",
    context: "Contexto",
    role: "Papel",
    challenge: "Desafio",
    approach: "Abordagem & arquitetura",
    stack: "Stack",
    flow: "Fluxo lógico",
    flowNote: "Visão simplificada, limitada ao que pode ser descrito.",
    tradeoffs: "Decisões & trade-offs",
    limits: "Limites do que é afirmado",
    live: "Live demo",
    repo: "Repositório",
    repoPending: "Repositório não público",
    lab: "Abrir lab interativo",
    maturity: "Maturidade",
    domains: "Domínios",
    next: "Próximo",
    contact: "Conversar sobre este case",
  },
  groups: {
    professional: ["Experiência profissional", "Trabalho realizado em empresas e clientes."],
    products: ["Produtos construídos", "Produtos autorais com código ou demo."],
    labs: ["Labs & experimentos", "Arquitetura e técnicas em ambiente controlado."],
    concepts: ["Conceitos em andamento", "Ideias e produtos ainda em construção."],
  },
  domains: {
    ai: "IA & LLMs", distributed: "Sistemas distribuídos", data: "Dados", integration: "Integrações",
    reliability: "Confiabilidade", fintech: "FinTech", saas: "SaaS", commerce: "E-commerce", architecture: "Arquitetura",
  },
  status: {
    experience: "Experiência profissional", poc: "POC em desenvolvimento", live: "Demo publicada", repo: "Repositório público",
    building: "Em desenvolvimento", simulated: "Demo local simulada", concept: "Conceito",
  },
};

const en: Copy = {
  meta: {
    workTitle: "Engineering portfolio — Ramon Santos",
    workDesc: "Ramon Santos's professional experience, own products, AI labs and concepts, organized by maturity, domain and stack.",
    caseFallback: "A software engineering case study by Ramon Santos.",
    caseNotFound: "Case not found — Ramon Santos",
  },
  nav: { work: "Work", trajectory: "Career", qa: "QA Lab" },
  hero: {
    role: "Senior Software Engineer — Backend & Full Stack — Technical Leadership",
    lead: "I engineer distributed systems, integrations, cloud platforms, data and AI. Working internationally and fully remote, from architecture design to production delivery.",
    work: "View work",
    cv: "Request CV",
    cvSubject: "CV request — Ramon Santos",
  },
  focus: {
    label: "Focus areas",
    items: [
      ["Architecture", "Boundaries, contracts and system evolution."],
      ["Distributed systems", "Microservices, events and consistency."],
      ["Integrations", "APIs, platforms and enterprise systems."],
      ["Cloud", "Cloud-native and multi-cloud environments."],
      ["Data", "Pipelines, ETL and processing."],
      ["AI engineering", "RAG, MCP, agents and LLMOps."],
    ],
  },
  remote: {
    label: "Availability",
    title: "Open to fully remote opportunities.",
    lead: "For international recruiters and teams: working remotely from Brazil, experienced in teams distributed across time zones.",
    points: ["Senior · Staff · Lead", "Backend & Full Stack", "EN · PT · ES"],
  },
  timeline: {
    label: "Career",
    title: "Professional journey",
    lead: "Confirmed companies and engagements. Where dates or details aren't public, they are left out.",
    related: "View case",
  },
  selected: {
    label: "Selected cases",
    title: "Highlighted professional work",
    lead: "Distributed systems, data, reliability and AI — described within what can be disclosed.",
    all: "Explore the full portfolio",
  },
  proof: {
    label: "Technical proof",
    title: "Where each stack was applied",
    lead: "No invented numbers: each domain points to the cases and repositories that demonstrate it.",
    area: "Domain",
    evidence: "Evidence",
    rows: proofRows(["Distributed systems", "Data engineering", "AI engineering", "Integrations", "Reliability", "Full stack product"]),
  },
  ai: {
    label: "Current specialization",
    title: "AI engineering, with technical honesty.",
    lead: "Five original labs with local demos and explicit simulation, plus an Interview Lab to defend every decision.",
  },
  qa: {
    label: "QA Production Lab",
    title: "Published console for agents, RAG and observability.",
    lead: "Accessible console/demo with a disconnected API and API URL configuration available. Deterministic baseline mode, lexical retrieval through a dev adapter and no LLM provider configured — no operational backend or production observability is claimed.",
    open: "Open console",
    pending: "Deployment pending",
  },
  work: {
    eyebrow: "Work",
    title: "Work, products and experiments.",
    lead: "Organized by maturity: professional experience, built products, labs & experiments and concepts in progress.",
    search: "Search",
    searchPlaceholder: "Search by name, company or technology",
    group: "Maturity",
    domain: "Domain",
    stack: "Stack",
    all: "All",
    clear: "Clear filters",
    results: (n) => `${n} ${n === 1 ? "item" : "items"}`,
    empty: "No items match these filters.",
    filters: "Filters",
  },
  detail: {
    back: "Work",
    context: "Context",
    role: "Role",
    challenge: "Challenge",
    approach: "Approach & architecture",
    stack: "Stack",
    flow: "Logical flow",
    flowNote: "Simplified view, limited to what can be described.",
    tradeoffs: "Decisions & trade-offs",
    limits: "Limits of what is claimed",
    live: "Live demo",
    repo: "Repository",
    repoPending: "Repository not public",
    lab: "Open interactive lab",
    maturity: "Maturity",
    domains: "Domains",
    next: "Next",
    contact: "Talk about this case",
  },
  groups: {
    professional: ["Professional experience", "Work delivered for companies and clients."],
    products: ["Built products", "Own products with code or a demo."],
    labs: ["Labs & experiments", "Architecture and techniques in a controlled setting."],
    concepts: ["Concepts in progress", "Ideas and products still being built."],
  },
  domains: {
    ai: "AI & LLMs", distributed: "Distributed systems", data: "Data", integration: "Integrations",
    reliability: "Reliability", fintech: "FinTech", saas: "SaaS", commerce: "E-commerce", architecture: "Architecture",
  },
  status: {
    experience: "Professional experience", poc: "Proof of concept in progress", live: "Published demo", repo: "Public repository",
    building: "In development", simulated: "Local simulated demo", concept: "Concept",
  },
};

const es: Copy = {
  meta: {
    workTitle: "Portafolio de ingeniería — Ramon Santos",
    workDesc: "Experiencia profesional, productos propios, labs de IA y conceptos de Ramon Santos, organizados por madurez, dominio y stack.",
    caseFallback: "Caso de ingeniería de software de Ramon Santos.",
    caseNotFound: "Caso no encontrado — Ramon Santos",
  },
  nav: { work: "Portafolio", trajectory: "Trayectoria", qa: "QA Lab" },
  hero: {
    role: "Senior Software Engineer — Backend & Full Stack — Technical Leadership",
    lead: "Ingeniería de sistemas distribuidos, integraciones, cloud, datos e IA. Trabajo internacional y 100% remoto, desde el diseño de la arquitectura hasta la entrega en producción.",
    work: "Ver portafolio",
    cv: "Pedir CV",
    cvSubject: "Solicitud de CV — Ramon Santos",
  },
  focus: {
    label: "Áreas de trabajo",
    items: [
      ["Arquitectura", "Fronteras, contratos y evolución de sistemas."],
      ["Sistemas distribuidos", "Microservicios, eventos y consistencia."],
      ["Integraciones", "APIs, plataformas y sistemas corporativos."],
      ["Cloud", "Entornos cloud-native y multi-cloud."],
      ["Datos", "Pipelines, ETL y procesamiento."],
      ["AI engineering", "RAG, MCP, agentes y LLMOps."],
    ],
  },
  remote: {
    label: "Disponibilidad",
    title: "Abierto a oportunidades 100% remotas.",
    lead: "Para reclutadores y equipos internacionales: trabajo en remoto desde Brasil, con experiencia en equipos distribuidos entre husos horarios.",
    points: ["Senior · Staff · Lead", "Backend & Full Stack", "ES · EN · PT"],
  },
  timeline: {
    label: "Trayectoria",
    title: "Trayectoria profesional",
    lead: "Empresas y trabajos confirmados. Cuando las fechas o los detalles no son públicos, se omiten.",
    related: "Ver caso",
  },
  selected: {
    label: "Casos seleccionados",
    title: "Experiencia profesional destacada",
    lead: "Sistemas distribuidos, datos, fiabilidad e IA — descritos dentro de lo que se puede divulgar.",
    all: "Explorar todo el portafolio",
  },
  proof: {
    label: "Prueba técnica",
    title: "Dónde se aplicó cada stack",
    lead: "Sin cifras inventadas: cada dominio apunta a los casos y repositorios que lo demuestran.",
    area: "Dominio",
    evidence: "Evidencia",
    rows: proofRows(["Sistemas distribuidos", "Ingeniería de datos", "AI engineering", "Integraciones", "Fiabilidad", "Producto full stack"]),
  },
  ai: {
    label: "Especialización actual",
    title: "AI engineering, con honestidad técnica.",
    lead: "Cinco labs propios con demos locales y simulación explícita, además de un Interview Lab para defender cada decisión.",
  },
  qa: {
    label: "QA Production Lab",
    title: "Consola publicada para agentes, RAG y observabilidad.",
    lead: "Consola/demo accesible, con API desconectada y configuración de la URL de la API disponible. Modo baseline determinista, recuperación léxica mediante un dev adapter y ningún proveedor LLM configurado; no se afirma que el backend ni la observabilidad de producción estén operativos.",
    open: "Abrir consola",
    pending: "Despliegue pendiente",
  },
  work: {
    eyebrow: "Portafolio",
    title: "Trabajo, productos y experimentos.",
    lead: "Organizado por madurez: experiencia profesional, productos construidos, labs y experimentos, y conceptos en curso.",
    search: "Buscar",
    searchPlaceholder: "Buscar por nombre, empresa o tecnología",
    group: "Madurez",
    domain: "Dominio",
    stack: "Stack",
    all: "Todos",
    clear: "Limpiar filtros",
    results: (n) => `${n} ${n === 1 ? "elemento" : "elementos"}`,
    empty: "Ningún elemento coincide con los filtros.",
    filters: "Filtros",
  },
  detail: {
    back: "Portafolio",
    context: "Contexto",
    role: "Rol",
    challenge: "Desafío",
    approach: "Enfoque y arquitectura",
    stack: "Stack",
    flow: "Flujo lógico",
    flowNote: "Vista simplificada, limitada a lo que se puede describir.",
    tradeoffs: "Decisiones y trade-offs",
    limits: "Límites de lo que se afirma",
    live: "Live demo",
    repo: "Repositorio",
    repoPending: "Repositorio no público",
    lab: "Abrir lab interactivo",
    maturity: "Madurez",
    domains: "Dominios",
    next: "Siguiente",
    contact: "Conversar sobre este caso",
  },
  groups: {
    professional: ["Experiencia profesional", "Trabajo realizado para empresas y clientes."],
    products: ["Productos construidos", "Productos propios con código o demo."],
    labs: ["Labs y experimentos", "Arquitectura y técnicas en un entorno controlado."],
    concepts: ["Conceptos en curso", "Ideas y productos aún en construcción."],
  },
  domains: {
    ai: "IA y LLMs", distributed: "Sistemas distribuidos", data: "Datos", integration: "Integraciones",
    reliability: "Fiabilidad", fintech: "FinTech", saas: "SaaS", commerce: "E-commerce", architecture: "Arquitectura",
  },
  status: {
    experience: "Experiencia profesional", poc: "POC en desarrollo", live: "Demo publicada", repo: "Repositorio público",
    building: "En desarrollo", simulated: "Demo local simulada", concept: "Concepto",
  },
};

function applyEditable(lang: Lang, base: Copy): Copy {
  const hero = siteContent.hero[lang];
  const availability = siteContent.availability[lang];
  return {
    ...base,
    hero: { ...base.hero, role: hero.role, lead: hero.lead },
    focus: {
      ...base.focus,
      items: siteContent.areas[lang].map((item) => [item.name, item.detail] as [string, string]),
    },
    remote: {
      ...base.remote,
      title: availability.title,
      lead: availability.lead,
      points: availability.points,
    },
  };
}

/** Hero, focus areas and availability text come from content/site.json. */
export const copy: Record<Lang, Copy> = {
  pt: applyEditable("pt", pt),
  en: applyEditable("en", en),
  es: applyEditable("es", es),
};
