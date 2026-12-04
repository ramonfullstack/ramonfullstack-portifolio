import type { Lang } from "@/lib/i18n";

/** TODO(owner): LinkedIn profile URL pending. Replace with the full profile URL (https://www.linkedin.com/in/<slug>) when the owner provides it. */
export const LINKEDIN_URL = "https://www.linkedin.com/";
export const GITHUB_URL = "https://github.com/ramonfullstack";
export const EMAIL = "ramonss.bque@gmail.com";
export const WHATSAPP_NUMBER = "5563981526117";
export const WHATSAPP_DISPLAY = "+55 (63) 98152-6117";

/**
 * QA Production Lab — operations console for agent runs, RAG and observability.
 *
 * Published console/demo only; deployment does not imply a connected API or LLM.
 * If reset to a "REPLACE_WITH_" placeholder, replace it with the deployed
 * console URL before publishing the portfolio.
 */
export const QA_PRODUCTION_LAB_URL = "https://agentic-ai-production-lab.vercel.app/";

/** True only once QA_PRODUCTION_LAB_URL has been replaced with a real deployed URL. */
export const QA_PRODUCTION_LAB_DEPLOYED = !QA_PRODUCTION_LAB_URL.includes("REPLACE_WITH_");

const whatsappMessage: Record<Lang, string> = {
  pt: "Olá, Ramon! Vi seu portfólio e gostaria de conversar sobre uma oportunidade profissional.",
  en: "Hi Ramon! I came across your portfolio and would like to talk about a professional opportunity.",
  es: "¡Hola, Ramon! Vi tu portafolio y me gustaría conversar sobre una oportunidad profesional.",
};

export function whatsappHref(lang: Lang) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage[lang])}`;
}

export const socials = [
  { name: "Instagram", handle: "@codertechlead", href: "https://www.instagram.com/codertechlead" },
  { name: "TikTok", handle: "@codertechlead", href: "https://www.tiktok.com/@codertechlead" },
  { name: "YouTube", handle: "@codertechlead", href: "https://www.youtube.com/@codertechlead" },
] as const;

export const SITE_URL = "https://ramonfullstack-portifolio.vercel.app";
