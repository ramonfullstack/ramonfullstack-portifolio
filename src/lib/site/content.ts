import type { Lang } from "@/lib/i18n";

type L = Record<Lang, string>;

export type Project = {
  name: string;
  desc: L;
  tech: string;
  live?: string;
  repo: string;
};

export const projects: Project[] = [
  {
    name: "GenTask",
    desc: {
      pt: "SaaS multi-tenant para gestão de tarefas, com Kanban, feed de atividades e etapas personalizáveis.",
      en: "Multi-tenant task management SaaS with a Kanban board, activity feed and customizable stages.",
      es: "SaaS multi-tenant de gestión de tareas, con tablero Kanban, feed de actividad y etapas personalizables.",
    },
    tech: "TypeScript",
    live: "https://gentask-bay.vercel.app",
    repo: "gentask",
  },
  {
    name: "Quarteto MVP",
    desc: {
      pt: "Plataforma para músicas, letras e repertórios de quartetos, com upload de áudio.",
      en: "Platform for vocal quartets to manage songs, lyrics and repertoires, with audio uploads.",
      es: "Plataforma para gestionar canciones, letras y repertorios de cuartetos, con carga de audio.",
    },
    tech: "TypeScript",
    live: "https://quarteto-mvp.vercel.app",
    repo: "quarteto-mvp",
  },
  {
    name: "KoSIT Validator",
    desc: {
      pt: "Validador e extrator de XML fiscal embutido em PDF, executado inteiramente no navegador.",
      en: "Validator and extractor for e-invoice XML embedded in PDFs, running entirely in the browser.",
      es: "Validador y extractor de XML fiscal incrustado en PDF, ejecutado íntegramente en el navegador.",
    },
    tech: "TypeScript",
    live: "https://kosit-validator.vercel.app",
    repo: "kosit_validator",
  },
  {
    name: "SaaS WhatsApp Multitenant",
    desc: {
      pt: "CRM multi-tenant para WhatsApp com Next.js, NestJS e integração Evolution API.",
      en: "Multi-tenant WhatsApp CRM built with Next.js and NestJS, integrated with the Evolution API.",
      es: "CRM multi-tenant para WhatsApp con Next.js, NestJS e integración con Evolution API.",
    },
    tech: "TypeScript",
    repo: "saas-whatsapp-multitenant",
  },
  {
    name: "AI Enterprise Hub",
    desc: {
      pt: "Backend FastAPI multi-tenant com arquitetura hexagonal, agentes de IA e RAG.",
      en: "Multi-tenant FastAPI backend with hexagonal architecture, AI agents and RAG.",
      es: "Backend FastAPI multi-tenant con arquitectura hexagonal, agentes de IA y RAG.",
    },
    tech: "Python",
    repo: "projeto_ia_full",
  },
  {
    name: "Clean Architecture + CQRS",
    desc: {
      pt: "Implementação prática de Clean Architecture e CQRS no ecossistema .NET.",
      en: "Hands-on implementation of Clean Architecture and CQRS in the .NET ecosystem.",
      es: "Implementación práctica de Clean Architecture y CQRS en el ecosistema .NET.",
    },
    tech: "C#",
    repo: "clean_architecture_crqs_net",
  },
  {
    name: "Habit Quest",
    desc: {
      pt: "Aplicativo mobile offline para hábitos gamificados com XP, níveis e sequências.",
      en: "Offline-first mobile app for gamified habits, with XP, levels and streaks.",
      es: "App móvil offline para hábitos gamificados, con XP, niveles y rachas.",
    },
    tech: "TypeScript",
    repo: "habit-quest",
  },
  {
    name: "ETL Data",
    desc: {
      pt: "Pipeline de extração de API e carga de dados com Entity Framework.",
      en: "API extraction and data loading pipeline built with Entity Framework.",
      es: "Pipeline de extracción desde API y carga de datos con Entity Framework.",
    },
    tech: "C#",
    repo: "ETLData",
  },
  {
    name: "Processor DB",
    desc: {
      pt: "Console web para monitorar e encerrar processos MySQL e PostgreSQL com auditoria.",
      en: "Web console to monitor and terminate MySQL and PostgreSQL processes, with an audit trail.",
      es: "Consola web para monitorear y finalizar procesos de MySQL y PostgreSQL, con auditoría.",
    },
    tech: "TypeScript",
    repo: "processor-db",
  },
  {
    name: "Voulki Test",
    desc: {
      pt: "Gestão de usuários full stack em .NET e Next.js, com validação e deploy em Docker.",
      en: "Full stack user management in .NET and Next.js, with validation and Docker deployment.",
      es: "Gestión de usuarios full stack en .NET y Next.js, con validación y despliegue en Docker.",
    },
    tech: "C#",
    repo: "voulkitest",
  },
  {
    name: "Agro Brasil",
    desc: {
      pt: "API FastAPI para simulação de seguros com regras de risco e precificação configurável.",
      en: "FastAPI service for insurance quotes, with risk rules and configurable pricing.",
      es: "API FastAPI para simular seguros, con reglas de riesgo y precios configurables.",
    },
    tech: "Python",
    repo: "agro-brasil-test",
  },
  {
    name: "Project Kadara",
    desc: {
      pt: "Web API em ASP.NET Core para reservas de apartamentos e evolução arquitetural.",
      en: "ASP.NET Core Web API for apartment bookings, built to explore architectural evolution.",
      es: "Web API en ASP.NET Core para reservas de apartamentos y evolución arquitectónica.",
    },
    tech: "C#",
    repo: "ProjectKadaraDotnet",
  },
];

export const experience: {
  role: string;
  company: string;
  period: L;
  place: L;
  summary: L;
  cases?: string[];
}[] = [
  {
    role: "Full Stack Developer · Data Scientist",
    company: "Pantheon · ExxonMobil",
    period: { pt: "Atual", en: "Current", es: "Actual" },
    place: {
      pt: "Brasil → Houston, EUA · Remoto",
      en: "Brazil → Houston, USA · Remote",
      es: "Brasil → Houston, EE. UU. · Remoto",
    },
    summary: {
      pt: "Apoio à operação de Houston trabalhando remotamente do Brasil. Contratado inicialmente como Data Scientist, hoje atua como Full Stack Developer. Participou de um hackathon interno de duas semanas.",
      en: "Supporting the Houston operation while working remotely from Brazil. Initially hired as a Data Scientist, now working as a Full Stack Developer. Took part in a two-week internal hackathon.",
      es: "Soporte a la operación de Houston trabajando en remoto desde Brasil. Contratado inicialmente como Data Scientist, hoy trabaja como Full Stack Developer. Participó en un hackathon interno de dos semanas.",
    },
    cases: ["exxonmobil-pantheon"],
  },
  {
    role: "Technical Lead",
    company: "DGT — Tecnologias e Soluções",
    period: { pt: "abr. 2026 — set. 2026", en: "Apr 2026 — Sep 2026", es: "abr. 2026 — sep. 2026" },
    place: {
      pt: "Estância Velha, RS · Remoto",
      en: "Estância Velha, Brazil · Remote",
      es: "Estância Velha, Brasil · Remoto",
    },
    summary: {
      pt: "Liderança técnica de produtos críticos, mentoria de times e definição de arquiteturas distribuídas. Atuação com .NET, Go, Node.js e TypeScript, integrações com RabbitMQ, Redis e MySQL, CI/CD e observabilidade.",
      en: "Technical leadership for business-critical products, team mentoring and distributed architecture design. Hands-on with .NET, Go, Node.js and TypeScript, RabbitMQ, Redis and MySQL integrations, CI/CD and observability.",
      es: "Liderazgo técnico de productos críticos, mentoría de equipos y definición de arquitecturas distribuidas. Trabajo con .NET, Go, Node.js y TypeScript, integraciones con RabbitMQ, Redis y MySQL, CI/CD y observabilidad.",
    },
    cases: ["dgt-rag-mcp"],
  },
  {
    role: "Senior Full Stack Developer",
    company: "Amaris Consulting",
    period: { pt: "fev. 2025 — abr. 2026", en: "Feb 2025 — Apr 2026", es: "feb. 2025 — abr. 2026" },
    place: {
      pt: "Lisboa, Portugal · Remoto",
      en: "Lisbon, Portugal · Remote",
      es: "Lisboa, Portugal · Remoto",
    },
    summary: {
      pt: "Desenvolvimento de microsserviços, APIs e plataformas B2B/B2C em ambientes cloud-native. Arquiteturas assíncronas com Kafka, Pub/Sub e RabbitMQ, frontends React/Next.js e processamento de dados em escala.",
      en: "Built microservices, APIs and B2B/B2C platforms in cloud-native environments. Asynchronous architectures with Kafka, Pub/Sub and RabbitMQ, React/Next.js frontends and data processing at scale.",
      es: "Desarrollo de microservicios, APIs y plataformas B2B/B2C en entornos cloud-native. Arquitecturas asíncronas con Kafka, Pub/Sub y RabbitMQ, frontends React/Next.js y procesamiento de datos a escala.",
    },
  },
  {
    role: "Full-stack Developer / Engineer",
    company: "Microsoft",
    period: { pt: "mar. 2023 — fev. 2025", en: "Mar 2023 — Feb 2025", es: "mar. 2023 — feb. 2025" },
    place: {
      pt: "Estados Unidos · Remoto",
      en: "United States · Remote",
      es: "Estados Unidos · Remoto",
    },
    summary: {
      pt: "Construção de sistemas financeiros e de dados em ambientes regulados, com C#, .NET Core, Node.js, Python, Angular e React. APIs de alta performance, pipelines de dados, cloud AWS e aplicações de IA e Machine Learning.",
      en: "Built financial and data systems in regulated environments with C#, .NET Core, Node.js, Python, Angular and React. High-performance APIs, data pipelines, AWS cloud, and AI and machine learning applications.",
      es: "Construcción de sistemas financieros y de datos en entornos regulados, con C#, .NET Core, Node.js, Python, Angular y React. APIs de alto rendimiento, pipelines de datos, cloud AWS y aplicaciones de IA y Machine Learning.",
    },
  },
  {
    role: "Site Reliability Engineer",
    company: "Magalu",
    period: { pt: "Período anterior", en: "Earlier", es: "Periodo anterior" },
    place: { pt: "Brasil", en: "Brazil", es: "Brasil" },
    summary: {
      pt: "Experiência em SRE, com foco em confiabilidade e operação de sistemas.",
      en: "SRE experience focused on system reliability and operations.",
      es: "Experiencia en SRE, con foco en la fiabilidad y la operación de sistemas.",
    },
    cases: ["magalu-sre"],
  },
];

export const stack = [
  "Go",
  ".NET / C#",
  "Python",
  "Node.js",
  "TypeScript",
  "React",
  "Snowflake",
  "Clean Architecture",
  "CQRS",
  "ETL",
  "AI",
];
