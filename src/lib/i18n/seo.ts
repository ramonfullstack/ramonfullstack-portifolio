import { SITE_URL } from "@/lib/site/contact";
import { DEFAULT_LANG, isLang, ogLocale, type Lang } from "./index";

export function langOf(match: { context?: unknown } | undefined): Lang {
  const value: unknown = (match?.context as { lang?: unknown } | undefined)?.lang;
  return isLang(value) ? value : DEFAULT_LANG;
}

export function seo({
  lang,
  title,
  description,
  path,
  type = "website",
  ogDescription,
}: {
  lang: Lang;
  title: string;
  description: string;
  path: string;
  type?: string;
  ogDescription?: string;
}) {
  const url = `${SITE_URL}${path}`;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: ogDescription ?? description },
      { property: "og:type", content: type },
      { property: "og:url", content: url },
      { property: "og:locale", content: ogLocale[lang] },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}
