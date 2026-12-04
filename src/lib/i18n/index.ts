import { createIsomorphicFn } from "@tanstack/react-start";
import { getCookie } from "@tanstack/react-start/server";

export type Lang = "pt" | "en" | "es";
export const LANGS: Lang[] = ["pt", "en", "es"];
export const DEFAULT_LANG: Lang = "pt";
export const LANG_COOKIE = "lang";
export const htmlLang: Record<Lang, string> = { pt: "pt-BR", en: "en", es: "es" };
export const ogLocale: Record<Lang, string> = { pt: "pt_BR", en: "en_US", es: "es_ES" };

export function isLang(value: unknown): value is Lang {
  return value === "pt" || value === "en" || value === "es";
}

/** Reads the visitor's language from the cookie on the server (SSR) and in the browser. */
export const readLang = createIsomorphicFn()
  .server((): Lang => {
    const value = getCookie(LANG_COOKIE);
    return isLang(value) ? value : DEFAULT_LANG;
  })
  .client((): Lang => {
    const match = document.cookie.match(/(?:^|;\s*)lang=(pt|en|es)/);
    if (match?.[1] && isLang(match[1])) return match[1];
    try {
      const stored = window.localStorage.getItem(LANG_COOKIE);
      if (isLang(stored)) return stored;
    } catch {
      /* storage unavailable */
    }
    return DEFAULT_LANG;
  });

export function persistLang(lang: Lang) {
  document.cookie = `${LANG_COOKIE}=${lang}; path=/; max-age=31536000; samesite=lax`;
  try {
    window.localStorage.setItem(LANG_COOKIE, lang);
  } catch {
    /* storage unavailable */
  }
}

/** Picks the entry for the active language. */
export function pick<T>(lang: Lang, value: Record<Lang, T>): T {
  return value[lang];
}
