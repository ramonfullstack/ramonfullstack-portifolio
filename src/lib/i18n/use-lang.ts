import { useRouter, useRouterState } from "@tanstack/react-router";
import { useCallback } from "react";
import { DEFAULT_LANG, isLang, persistLang, type Lang } from "./index";

/** Active language from the root route context; setLang persists it and re-renders every route. */
export function useLang() {
  const router = useRouter();
  const lang = useRouterState({
    select: (s) => {
      const value: unknown = (s.matches[0]?.context as { lang?: unknown } | undefined)?.lang;
      return isLang(value) ? value : DEFAULT_LANG;
    },
  });
  const setLang = useCallback(
    (next: Lang) => {
      persistLang(next);
      void router.invalidate();
    },
    [router],
  );
  return { lang, setLang };
}

import { messages } from "./messages";

/** Language plus its message catalog. */
export function useT() {
  const { lang, setLang } = useLang();
  return { lang, setLang, t: messages[lang] };
}
