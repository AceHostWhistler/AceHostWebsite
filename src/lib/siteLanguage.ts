import { useEffect, useState } from "react";
import type { BookingLang } from "@/components/booking/bookingText";

/**
 * Visitor language for the parts we translate ourselves (booking panel and
 * private-offer banner): ?lang=zh|zh-tw|es|en wins, else the browser's language.
 * The rest of the site is English; Chrome, Safari and Edge offer to translate
 * it. Parts we translate are marked translate="no" (+ "notranslate") so the
 * browser leaves them alone.
 */
const SUPPORTED: BookingLang[] = ["en", "zh", "zht", "es"];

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
  const browser = navigator.languages?.length ? navigator.languages : [navigator.language];
  for (const code of browser) {
    const lang = fromCode(code);
    if (lang) return lang;
  }
  return "en";
}

/** English on the server and first render (no hydration mismatch), then the visitor's language. */
export function useSiteLanguage(): BookingLang {
  const [lang, setLang] = useState<BookingLang>("en");
  useEffect(() => setLang(detect()), []);
  return lang;
}

/** Props for an element we translate ourselves, so browser translation skips it. */
export const ownTranslation = (lang: BookingLang) =>
  lang === "en" ? {} : ({ translate: "no", className: "notranslate" } as const);
