import type { Lang } from "@/lib/i18n";
import { siteContent } from "@/lib/site/site-content";

/** TODO(owner): LinkedIn profile URL pending. Replace with the full profile URL (https://www.linkedin.com/in/<slug>) when the owner provides it. */
export const LINKEDIN_URL = siteContent.contact.linkedin;
export const GITHUB_URL = siteContent.contact.github;
export const EMAIL = siteContent.contact.email;
export const WHATSAPP_NUMBER = siteContent.contact.whatsappNumber;
export const WHATSAPP_DISPLAY = siteContent.contact.whatsappDisplay;

export function githubHandle(url: string = GITHUB_URL): string {
  try {
    const name = new URL(url).pathname.split("/").filter(Boolean)[0];
    return name ? `@${name}` : url;
  } catch {
    return url;
  }
}

/**
 * QA Production Lab — operations console for agent runs, RAG and observability.
 *
 * Published console/demo only; deployment does not imply a connected API or LLM.
 * If reset to a "REPLACE_WITH_" placeholder, replace it with the deployed
 * console URL before publishing the portfolio.
 */
export const QA_PRODUCTION_LAB_URL =
  "https://agentic-ai-production-lab.vercel.app/";

/** True only once QA_PRODUCTION_LAB_URL has been replaced with a real deployed URL. */
export const QA_PRODUCTION_LAB_DEPLOYED =
  !QA_PRODUCTION_LAB_URL.includes("REPLACE_WITH_");

const whatsappMessage: Record<Lang, string> = {
  pt: "Olá, Ramon! Vi seu portfólio e gostaria de conversar sobre uma oportunidade profissional.",
  en: "Hi Ramon! I came across your portfolio and would like to talk about a professional opportunity.",
  es: "¡Hola, Ramon! Vi tu portafolio y me gustaría conversar sobre una oportunidad profesional.",
};

export function whatsappHref(lang: Lang) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage[lang])}`;
}

export const socials = siteContent.contact.socials;

export const SITE_URL = "https://ramonfullstack-portifolio.vercel.app";
