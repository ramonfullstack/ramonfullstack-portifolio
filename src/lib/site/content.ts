import type { Lang } from "@/lib/i18n";
import { siteContent } from "@/lib/site/site-content";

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

export const experience = siteContent.experiences;
export const stack = siteContent.stack;
