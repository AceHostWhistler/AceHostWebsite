import { useEffect, useState } from "react";

/** Currencies guests can view prices in. Payment is always charged in CAD. */
export const DISPLAY_CURRENCIES = [
  { code: "CAD", flag: "🇨🇦", label: "Canadian dollar", inPhrase: "Canadian dollars" },
  { code: "USD", flag: "🇺🇸", label: "US dollar", inPhrase: "US dollars" },
  { code: "EUR", flag: "🇪🇺", label: "Euro", inPhrase: "euros" },
  { code: "GBP", flag: "🇬🇧", label: "British pound", inPhrase: "British pounds" },
  { code: "AUD", flag: "🇦🇺", label: "Australian dollar", inPhrase: "Australian dollars" },
  { code: "JPY", flag: "🇯🇵", label: "Japanese yen", inPhrase: "Japanese yen" },
  { code: "MXN", flag: "🇲🇽", label: "Mexican peso", inPhrase: "Mexican pesos" },
] as const;
export type DisplayCurrency = (typeof DISPLAY_CURRENCIES)[number]["code"];

const STORAGE_KEY = "acehost:currency";
const EVENT = "acehost:currency";
let ratesPromise: Promise<Record<string, number> | null> | null = null;

const RATE_CODES = DISPLAY_CURRENCIES.map((c) => c.code).filter((c) => c !== "CAD");

function loadRates() {
  if (!ratesPromise) {
    // The currency list is part of the URL, so a cached answer from before a
    // currency was added (browser or CDN) is never reused without its rate.
    ratesPromise = fetch(`/api/fx?c=${RATE_CODES.join(",")}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => (j?.rates as Record<string, number>) ?? null)
      .catch(() => null)
      .then((rates) => {
        if (!rates || RATE_CODES.some((c) => typeof rates[c] !== "number")) ratesPromise = null;
        return rates;
      });
  }
  return ratesPromise;
}

const isCode = (c: unknown): c is DisplayCurrency => DISPLAY_CURRENCIES.some((d) => d.code === c);

/** The guest's chosen display currency, shared across the page and remembered. */
export function useDisplayCurrency() {
  const [currency, setState] = useState<DisplayCurrency>("CAD");
  const [rates, setRates] = useState<Record<string, number> | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (isCode(saved)) setState(saved);
    const onChange = (e: Event) => {
      const c = (e as CustomEvent).detail;
      if (isCode(c)) setState(c);
    };
    window.addEventListener(EVENT, onChange);
    return () => window.removeEventListener(EVENT, onChange);
  }, []);

  useEffect(() => {
    if (currency !== "CAD" && !rates?.[currency]) loadRates().then((r) => { if (r?.[currency]) setRates(r); });
  }, [currency, rates]);

  const setCurrency = (c: DisplayCurrency) => {
    localStorage.setItem(STORAGE_KEY, c);
    window.dispatchEvent(new CustomEvent(EVENT, { detail: c }));
  };

  const rate = currency === "CAD" ? 1 : rates?.[currency];
  /** True when prices are being shown converted (approximate). */
  const converted = currency !== "CAD" && !!rate;

  /** Format a CAD amount in the display currency (falls back to CAD until rates load). */
  const fmt = (cad: number, decimals = 0, opts: { compact?: boolean; withCode?: boolean } = {}) => {
    const code = converted ? currency : "CAD";
    const value = converted ? cad * rate! : cad;
    const d = code === "JPY" ? 0 : decimals;
    // Calendar cells are ~36px wide: converted prices show the bare number (the
    // currency tag at the top of the panel names it), shortened past 10,000 (111K).
    // A bare "$" would read as CAD, and "MX$"/"US$" prefixes don't fit.
    if (opts.compact && converted) {
      return new Intl.NumberFormat("en-CA", {
        ...(value >= 10_000
          ? { notation: "compact" as const, maximumSignificantDigits: 3 }
          : { maximumFractionDigits: 0 }),
      }).format(value);
    }
    const formatted = new Intl.NumberFormat("en-CA", {
      style: "currency",
      currency: code,
      currencyDisplay: "narrowSymbol",
      minimumFractionDigits: d,
      maximumFractionDigits: d,
    }).format(value);
    const showCode = opts.withCode || converted;
    return showCode ? `${formatted} ${code}` : formatted;
  };

  return { currency, setCurrency, converted, fmt };
}

export function currencyLabel(code: string): string {
  return DISPLAY_CURRENCIES.find((c) => c.code === code)?.inPhrase ?? code;
}

/** Small pill-style currency picker. */
export function CurrencyPicker({ className = "" }: { className?: string }) {
  const { currency, setCurrency } = useDisplayCurrency();
  const current = DISPLAY_CURRENCIES.find((c) => c.code === currency)!;
  return (
    <label
      className={`relative inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full bg-stone-100 py-1 pl-2.5 pr-6 text-xs font-medium text-stone-700 ring-1 ring-stone-200 hover:bg-stone-200 ${className}`}
      title="Show prices in another currency. You always pay in Canadian dollars."
    >
      <span aria-hidden="true">{current.flag}</span>
      {current.code}
      <svg className="pointer-events-none absolute right-2 h-3 w-3 text-stone-500" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
        <path d="M5.3 7.3a1 1 0 0 1 1.4 0L10 10.6l3.3-3.3a1 1 0 1 1 1.4 1.4l-4 4a1 1 0 0 1-1.4 0l-4-4a1 1 0 0 1 0-1.4z" />
      </svg>
      <select
        aria-label="Display currency"
        className="absolute inset-0 cursor-pointer opacity-0"
        value={currency}
        onChange={(e) => setCurrency(e.target.value as DisplayCurrency)}
      >
        {DISPLAY_CURRENCIES.map((c) => (
          <option key={c.code} value={c.code}>
            {c.flag} {c.code} · {c.label}
          </option>
        ))}
      </select>
    </label>
  );
}
