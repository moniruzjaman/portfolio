import { createContext, useContext, useEffect, useMemo } from "react";
import type { ReactNode } from "react";
import { useLocation } from "wouter";
import { hrefFor, splitLangPath } from "@/lib/lang-url";
import type { Lang } from "@/lib/lang-url";

export type { Lang };

/** Also read by the language boot script in index.html — keep the two in step. */
const STORAGE_KEY = "ph:lang";

/**
 * Remember an explicit choice made with the nav switcher. Merely opening a page
 * is not a choice, so nothing else writes this.
 */
export function rememberLang(lang: Lang): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    /* storage blocked — the URL still carries the language */
  }
}

/**
 * Language is a first-class audience concern, not a decoration — Bangla-speaking
 * extension officers are the primary readers. The switcher sets <html lang> so
 * screen readers switch voice.
 *
 * The URL alone decides the language: /bn/… pages are Bangla (and prerendered
 * as Bangla), unprefixed pages are English. In-site links keep the prefix (see
 * components/LocalLink), so readers stay in their language while browsing. The
 * remembered choice is applied before the app boots: index.html sends a visitor
 * who chose Bangla and arrives from outside the site to the /bn/ page. The
 * switcher is a real link to the mirrored URL (crawlable, carries hreflang).
 */
function useLang() {
  const [location] = useLocation();
  const value = useMemo(() => {
    const { lang, clean } = splitLangPath(location);
    return {
      lang,
      t: (en: string, bn: string) => (lang === "bn" ? bn : en),
      /** href of the same page in the other language (real link, hreflang-carrying). */
      langSwitchHref: hrefFor(lang === "bn" ? "en" : "bn", clean),
    };
  }, [location]);

  const { lang } = value;
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return value;
}

type LangValue = ReturnType<typeof useLang>;
const LangContext = createContext<LangValue | null>(null);

/** Must be rendered INSIDE <Router> — it derives language from the location. */
export function LangProvider({ children }: { children: ReactNode }) {
  const value = useLang();
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useI18n(): LangValue {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useI18n must be used inside <LangProvider>");
  return ctx;
}
