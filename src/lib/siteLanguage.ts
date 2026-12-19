import { useEffect, useState } from "react";
import type { BookingLang } from "@/components/booking/bookingText";

/**
 * Visitor language for the parts we translate ourselves (booking panel and
 * private-offer banner): ?lang=zh|zh-tw|es|en wins. Without it, private offer
 * pages (/offers/<token>) start in English and the visitor picks a language
 * in the switcher; other pages follow the browser's language.
 * The rest of the site is English; Chrome, Safari and Edge offer to translate
 * it. Parts we translate are marked translate="no" (+ "notranslate") so the
 * browser leaves them alone.
 */
const SUPPORTED: BookingLang[] = ["en", "zh", "zht", "es"];

/** Switcher labels, each in its own language. */
export const LANGUAGE_OPTIONS: { lang: BookingLang; label: string; param: string }[] = [
  { lang: "en", label: "English", param: "en" },
  { lang: "zh", label: "简体中文", param: "zh" },
  { lang: "zht", label: "繁體中文", param: "zh-tw" },
  { lang: "es", label: "Español", param: "es" },
];

/** Chinese written in Traditional characters: Taiwan, Hong Kong, Macau, or an explicit Hant script. */
const TRADITIONAL_ZH = /^zh-(tw|hk|mo|hant)\b/;

function fromCode(code: string | null | undefined): BookingLang | null {
  const lower = (code ?? "").toLowerCase();
  if (lower === "zht" || TRADITIONAL_ZH.test(lower)) return "zht";
  const base = lower.split("-")[0];
  return (SUPPORTED as string[]).includes(base) ? (base as BookingLang) : null;
}

function detect(): BookingLang {
  const forced = fromCode(new URLSearchParams(window.location.search).get("lang"));
  if (forced) return forced;
  if (window.location.pathname.startsWith("/offers/")) return "en";
  const browser = navigator.languages?.length ? navigator.languages : [navigator.language];
  for (const code of browser) {
    const lang = fromCode(code);
    if (lang) return lang;
  }
  return "en";
}

// One language for the whole page, so the switcher updates every translated part at once.
let current: BookingLang | null = null;
const listeners = new Set<(lang: BookingLang) => void>();

/** Switch the page language and keep it in the address bar (?lang=), so a shared or reloaded link keeps it. */
export function setSiteLanguage(lang: BookingLang) {
  current = lang;
  const url = new URL(window.location.href);
  const param = LANGUAGE_OPTIONS.find((o) => o.lang === lang)?.param ?? lang;
  if (lang === "en") url.searchParams.delete("lang");
  else url.searchParams.set("lang", param);
  window.history.replaceState(window.history.state, "", url.toString());
  listeners.forEach((fn) => fn(lang));
}

/** English on the server and first render (no hydration mismatch), then the visitor's language. */
export function useSiteLanguage(): BookingLang {
  const [lang, setLang] = useState<BookingLang>("en");
  useEffect(() => {
    if (current === null) current = detect();
    setLang(current);
    listeners.add(setLang);
    return () => {
      listeners.delete(setLang);
    };
  }, []);
  return lang;
}

/** Props for an element we translate ourselves, so browser translation skips it. */
export const ownTranslation = (lang: BookingLang) =>
  lang === "en" ? {} : ({ translate: "no", className: "notranslate" } as const);
