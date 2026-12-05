import type { Lang } from "@/lib/i18n";

// Honesty rule: a certification is shown as earned only when it has status "certified"
// AND a verifiable credential URL. Nothing here has been earned yet, so every entry is
// "in_progress" with no date, credential ID or Credly link.

export type CertProvider = "aws" | "azure" | "gcp";
export type CertStatus = "in_progress" | "certified";

export type Certification = {
  id: string;
  provider: CertProvider;
  /** Official exam name, in English, identical in every language. */
  officialName: string;
  code?: string;
  level: "Associate" | "Professional" | "Expert";
  status: CertStatus;
  targetDate?: string;
  credlyUrl?: string;
  credentialId?: string;
};

export const CERT_PROVIDERS: CertProvider[] = ["aws", "azure", "gcp"];

export const certifications: Certification[] = [
  {
    id: "aws-saa",
    provider: "aws",
    officialName: "AWS Certified Solutions Architect – Associate",
    code: "SAA-C03",
    level: "Associate",
    status: "in_progress",
  },
  {
    id: "aws-dva",
    provider: "aws",
    officialName: "AWS Certified Developer – Associate",
    code: "DVA-C02",
    level: "Associate",
    status: "in_progress",
  },
  {
    id: "aws-sap",
    provider: "aws",
    officialName: "AWS Certified Solutions Architect – Professional",
    code: "SAP-C02",
    level: "Professional",
    status: "in_progress",
  },
  {
    id: "az-104",
    provider: "azure",
    officialName: "Microsoft Certified: Azure Administrator Associate",
    code: "AZ-104",
    level: "Associate",
    status: "in_progress",
  },
  {
    id: "az-305",
    provider: "azure",
    officialName: "Microsoft Certified: Azure Solutions Architect Expert",
    code: "AZ-305",
    level: "Expert",
    status: "in_progress",
  },
  {
    id: "az-204",
    provider: "azure",
    officialName: "Microsoft Certified: Azure Developer Associate",
    code: "AZ-204",
    level: "Associate",
    status: "in_progress",
  },
  {
    id: "ai-102",
    provider: "azure",
    officialName: "Microsoft Certified: Azure AI Engineer Associate",
    code: "AI-102",
    level: "Associate",
    status: "in_progress",
  },
  {
    id: "gcp-ace",
    provider: "gcp",
    officialName: "Google Cloud Certified – Associate Cloud Engineer",
    level: "Associate",
    status: "in_progress",
  },
  {
    id: "gcp-pca",
    provider: "gcp",
    officialName: "Google Cloud Certified – Professional Cloud Architect",
    level: "Professional",
    status: "in_progress",
  },
];

/** Earned only with both the status and a verifiable credential link. */
export const isEarned = (c: Certification) =>
  c.status === "certified" && Boolean(c.credlyUrl);

export const providerName: Record<CertProvider, string> = {
  aws: "AWS · Amazon Web Services",
  azure: "Microsoft Azure",
  gcp: "Google Cloud Platform (GCP)",
};

type CertCopy = {
  nav: string;
  label: string;
  title: string;
  lead: string;
  filter: string;
  all: string;
  inProgress: string;
  certified: string;
  verify: string;
  progress: (done: number, total: number) => string;
  focus: string;
  note: string;
};

export const certCopy: Record<Lang, CertCopy> = {
  pt: {
    nav: "Certificações",
    label: "Cloud",
    title: "Cloud Certifications Roadmap",
    lead: "Trilha de certificações em andamento em AWS, Microsoft Azure e Google Cloud, para formalizar a experiência em arquitetura de soluções cloud.",
    filter: "Filtrar por provedor",
    all: "Todos",
    inProgress: "Em preparação",
    certified: "Certificado",
    verify: "Verificar no Credly",
    progress: (done, total) => `${done} de ${total} concluídas`,
    focus:
      "Foco de estudo: Cloud Architecture, Solutions Architect, DevOps, CI/CD, Kubernetes e Docker.",
    note: "Nenhuma destas certificações foi obtida ainda. Cada item só passa a “Certificado” com link de verificação público.",
  },
  en: {
    nav: "Certifications",
    label: "Cloud",
    title: "Cloud Certifications Roadmap",
    lead: "Certifications in progress across AWS, Microsoft Azure and Google Cloud, to formalize hands-on experience in cloud solution architecture.",
    filter: "Filter by provider",
    all: "All",
    inProgress: "In preparation",
    certified: "Certified",
    verify: "Verify on Credly",
    progress: (done, total) => `${done} of ${total} completed`,
    focus:
      "Study focus: Cloud Architecture, Solutions Architect, DevOps, CI/CD, Kubernetes and Docker.",
    note: "None of these certifications has been earned yet. An item only becomes “Certified” with a public verification link.",
  },
  es: {
    nav: "Certificaciones",
    label: "Cloud",
    title: "Cloud Certifications Roadmap",
    lead: "Certificaciones en curso en AWS, Microsoft Azure y Google Cloud, para formalizar la experiencia en arquitectura de soluciones cloud.",
    filter: "Filtrar por proveedor",
    all: "Todos",
    inProgress: "En preparación",
    certified: "Certificado",
    verify: "Verificar en Credly",
    progress: (done, total) => `${done} de ${total} completadas`,
    focus:
      "Enfoque de estudio: Cloud Architecture, Solutions Architect, DevOps, CI/CD, Kubernetes y Docker.",
    note: "Ninguna de estas certificaciones se ha obtenido todavía. Un elemento solo pasa a “Certificado” con un enlace público de verificación.",
  },
};
