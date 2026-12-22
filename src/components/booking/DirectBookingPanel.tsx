import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/router";
import { CheckCircle2, ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import { addDaysISO, formatDate as fmtDate, formatMoney, nights, todayISO, toISO } from "./dates";
import { currencyLabel, CurrencyPicker, useDisplayCurrency } from "./currency";
import { BookDirectReasons, DatesConfirmedNote, GoogleReviewsCard, LiveSyncNote } from "./BookingTrust";
import { BOOKING_TERMS_PATH, BOOKING_TERMS_VERSION, type TermsHome } from "@/data/bookingTerms";
import BookingTermsBody from "./BookingTermsBody";
import ContactHostButton from "./ContactHostButton";
import { listingIncludesVipConcierge } from "@/data/listings/vipConcierge";
import { airbnbStayUrl } from "@/lib/airbnbStay";
import { useSiteLanguage } from "@/lib/siteLanguage";
import { bookingF, bookingT, dateLocale, lineTitle, WEEKDAYS_BY_LANG, type BookingLang } from "./bookingText";

type Day = {
  date: string;
  available: boolean;
  price: number;
  currency: string;
  minNights: number;
  cta: boolean;
  ctd: boolean;
};
type Quote = {
  currency: string;
  lines: { title: string; amount: number; isTax: boolean }[];
  total: number;
  payment?: {
    card: boolean;
    cardFeePercent: number;
    cardFee: number;
    totalWithCard: number;
    depositPercent: number;
    depositNow: number;
    balance: number;
    balanceDueDate: string | null;
    canSplit: boolean;
    wireEmail: string;
  };
  /** Damage deposit card hold, in the quote currency. */
  damageDeposit?: number;
  /** Home details for the guest's Booking Terms. */
  home?: { location: string; checkInTime: string; checkOutTime: string; maxGuests: number | null } | null;
};
type PayPlan = "full" | "deposit";
type PayMethod = "card" | "wire";
/** Wire payments are paused for now: card only. */
const WIRE_ENABLED = false;
const FALLBACK_EMAIL = "ben@acehost.ca";
const SESSION_KEY = "acehost:checkoutSession";

type Props = {
  /** Website page path, e.g. /listings/bluffs-unit-4-taluswood */
  path: string;
  propertyName: string;
  maxGuests?: number;
  includeVipConcierge?: boolean;
  airbnbLink?: string;
  /** Private offer token (/offers/<token>): prices and books with its coupon. */
  offer?: string;
  /** Panel language; English unless a private offer page asks otherwise. */
  lang?: BookingLang;
};

const input =
  "w-full rounded-lg border border-stone-300 bg-white px-3 py-2.5 text-sm text-stone-900 focus:border-stone-900 focus:outline-none focus:ring-1 focus:ring-stone-900";

function monthGrid(year: number, month: number): (string | null)[] {
  const first = new Date(year, month, 1);
  const days = new Date(year, month + 1, 0).getDate();
  const cells: (string | null)[] = Array(first.getDay()).fill(null);
  for (let d = 1; d <= days; d++) cells.push(toISO(new Date(year, month, d)));
  return cells;
}

/**
 * Live Guesty calendar + direct booking. Selecting dates fetches a real
 * Guesty quote; submitting creates a "Website" reservation in Guesty.
 */
export default function DirectBookingPanel({
  path,
  propertyName,
  maxGuests = 20,
  includeVipConcierge,
  airbnbLink,
  offer,
  lang: langProp,
}: Props) {
  // Visitor's language (?lang= or browser) unless a page fixes it. We translate
  // the panel ourselves, so browser translation is told to skip it.
  const siteLang = useSiteLanguage();
  const lang: BookingLang = langProp ?? siteLang;
  const router = useRouter();
  const t = bookingT(lang);
  const WEEKDAYS = WEEKDAYS_BY_LANG[lang];
  const formatDate = (iso: string, opts?: Intl.DateTimeFormatOptions) => fmtDate(iso, opts, dateLocale(lang));
  const today = todayISO();

  const [days, setDays] = useState<Map<string, Day> | null>(null);
  const [calError, setCalError] = useState("");
  const [monthOffset, setMonthOffset] = useState(0);
  const [checkIn, setCheckIn] = useState<string | null>(null);
  const [checkOut, setCheckOut] = useState<string | null>(null);
  const [guests, setGuests] = useState(2);
  const [hint, setHint] = useState("");

  const [quote, setQuote] = useState<Quote | null>(null);
  const [quoteError, setQuoteError] = useState("");
  const [quoting, setQuoting] = useState(false);

  const [step, setStep] = useState<"dates" | "details" | "confirming" | "done">("dates");
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", phone: "", message: "", company: "" });
  const [submitting, setSubmitting] = useState(false);
  const [bookError, setBookError] = useState("");
  const [result, setResult] = useState<{
    confirmationCode: string | null;
    status: string;
    paidByCard?: boolean;
    paymentPlan?: PayPlan;
    balanceDueDate?: string | null;
  } | null>(null);
  const [payMethod, setPayMethod] = useState<PayMethod>("card");
  const [payPlan, setPayPlan] = useState<PayPlan>("full");
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [notice, setNotice] = useState("");
  const wireEmail = quote?.payment?.wireEmail ?? FALLBACK_EMAIL;
  const cardAvailable = !!quote?.payment?.card;
  const method: PayMethod = cardAvailable || !WIRE_ENABLED ? (WIRE_ENABLED ? payMethod : "card") : "wire";
  const { fmt, converted, currency } = useDisplayCurrency();
  // While choosing dates prices can show in the guest's currency; at payment they're always CAD.
  const atPayment = step === "details";
  const money = (n: number) =>
    atPayment || !quote
      ? `${formatMoney(n, quote?.currency ?? "CAD", 2)} CAD`
      : fmt(n, 2, { withCode: true });
  const cadExact = (n: number) => `${formatMoney(n, quote?.currency ?? "CAD", 2)} CAD`;
  const grandTotal = quote ? quote.total : 0;
  const dueToday =
    method === "card" && quote?.payment && payPlan === "deposit" && quote.payment.canSplit
      ? quote.payment.depositNow
      : grandTotal;
  const cadTotal = dueToday;
  const [showTerms, setShowTerms] = useState(false);
  const termsHome: TermsHome | undefined =
    quote && checkIn && checkOut
      ? {
          name: propertyName,
          location: quote.home?.location,
          checkIn,
          checkOut,
          nights: nights(checkIn, checkOut),
          guests,
          maxGuests: quote.home?.maxGuests ?? maxGuests,
          checkInTime: quote.home?.checkInTime ?? "16:00",
          checkOutTime: quote.home?.checkOutTime ?? "10:00",
          currency: quote.currency,
          total: grandTotal,
          taxes: quote.lines.filter((l) => l.isTax).map((l) => ({ title: l.title, amount: l.amount })),
          dueNow: dueToday,
          balance: dueToday < grandTotal ? quote.payment?.balance : undefined,
          balanceDueDate: dueToday < grandTotal ? quote.payment?.balanceDueDate : undefined,
          guestName: `${form.firstName} ${form.lastName}`.trim() || undefined,
          damageDeposit: quote.damageDeposit || undefined,
        }
      : undefined;

  const [calAttempt, setCalAttempt] = useState(0);

  // Load ~13 months of availability once (and again when the guest taps "Try again").
  useEffect(() => {
    const ctrl = new AbortController();
    setCalError("");
    const to = addDaysISO(today, 395);
    fetch(`/api/guesty/calendar?${new URLSearchParams({ path, from: today, to })}`, { signal: ctrl.signal })
      .then(async (r) => {
        const j = await r.json();
        if (!r.ok) throw new Error(t(j.error || "Calendar unavailable"));
        setDays(new Map((j.days as Day[]).map((d) => [d.date, d])));
      })
      .catch((e) => e.name !== "AbortError" && setCalError(e.message));
    return () => ctrl.abort();
  }, [path, today, calAttempt]);

  // Prefill from /book search (?checkIn=&checkOut=&guests=).
  useEffect(() => {
    if (!router.isReady) return;
    const { checkIn: ci, checkOut: co, guests: g } = router.query;
    if (typeof ci === "string" && typeof co === "string" && co > ci && ci >= today) {
      setCheckIn(ci);
      setCheckOut(co);
      const [y, m] = ci.split("-").map(Number);
      const now = new Date();
      setMonthOffset(Math.max(0, (y - now.getFullYear()) * 12 + (m - 1 - now.getMonth())));
    }
    if (g && Number(g) > 0) setGuests(Math.min(Number(g), maxGuests));
  }, [router.isReady, router.query, today, maxGuests]);

  // Back from Stripe Checkout (?booking=paid&session_id= / ?booking=cancelled).
  useEffect(() => {
    if (!router.isReady) return;
    const { booking, session_id } = router.query;
    if (booking === "paid" && typeof session_id === "string") {
      let stopped = false;
      setStep("confirming");
      const apply = async () => {
        for (let i = 0; i < 20 && !stopped; i++) {
          const r = await fetch(`/api/guesty/checkout?${new URLSearchParams({ session_id })}`);
          const j = await r.json();
          if (stopped) return;
          if (j.checkIn) setCheckIn(j.checkIn);
          if (j.checkOut) setCheckOut(j.checkOut);
          if (j.guests) setGuests(j.guests);
          if (j.datesUnavailable) {
            setNotice(t("Sorry, your dates are no longer available."));
            setBookError(t("Sorry, your dates are no longer available."));
            setStep("dates");
            sessionStorage.removeItem(SESSION_KEY);
            return;
          }
          if (j.paid) {
            setResult({
              confirmationCode: j.confirmationCode,
              status: "confirmed",
              paidByCard: true,
              paymentPlan: j.paymentPlan === "deposit" ? "deposit" : "full",
              balanceDueDate: j.balanceDueDate || null,
            });
            setStep("done");
            sessionStorage.removeItem(SESSION_KEY);
            return;
          }
          await new Promise((resolve) => setTimeout(resolve, 1000));
        }
        if (!stopped) {
          setNotice(t("We're still confirming your dates and payment. Please wait a moment, or email us if you don't receive a confirmation."));
          setStep("dates");
        }
      };
      apply().catch(() => {
        if (!stopped) setNotice(t("We couldn't check your payment. Please email us if you don't receive a confirmation."));
      });
      return () => {
        stopped = true;
      };
    } else if (booking === "cancelled") {
      const sessionId = sessionStorage.getItem(SESSION_KEY);
      sessionStorage.removeItem(SESSION_KEY);
      setNotice(t("Payment wasn't completed. You can try again whenever you're ready."));
      if (sessionId) {
        fetch("/api/guesty/checkout?cancel=1", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ sessionId }),
        }).catch(() => null);
      }
    }
  }, [router.isReady, router.query]);

  const isFree = (iso: string) => !!days?.get(iso)?.available;

  /** Can the guest check out on `end` having checked in on `start`? */
  const validCheckout = (start: string, end: string): string | null => {
    if (end <= start) return t("Check-out must be after check-in.");
    for (let d = start; d < end; d = addDaysISO(d, 1)) if (!isFree(d)) return t("Some of those nights are already booked.");
    if (days?.get(end)?.ctd) return t("Check-out isn't possible on that day.");
    const min = days?.get(start)?.minNights ?? 1;
    if (nights(start, end) < min) return bookingF.minStay(lang, formatDate(start), min);
    return null;
  };

  const onDayClick = (iso: string) => {
    setHint("");
    setStep("dates");
    if (!checkIn || checkOut || iso <= checkIn) {
      if (!isFree(iso)) return;
      if (days?.get(iso)?.cta) return setHint(t("Arrival isn't possible on that day."));
      setCheckIn(iso);
      setCheckOut(null);
      const min = days?.get(iso)?.minNights ?? 1;
      if (min > 1) setHint(bookingF.minStay(lang, formatDate(iso), min));
      return;
    }
    const problem = validCheckout(checkIn, iso);
    if (problem) return setHint(problem);
    setCheckOut(iso);
  };

  // Fetch a live Guesty quote whenever a complete stay is selected.
  useEffect(() => {
    setQuote(null);
    setQuoteError("");
    if (!checkIn || !checkOut || !days) return;
    const problem = validCheckout(checkIn, checkOut);
    if (problem) return setQuoteError(problem);
    const ctrl = new AbortController();
    setQuoting(true);
    fetch("/api/guesty/quote", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ path, checkIn, checkOut, guests, offer }),
      signal: ctrl.signal,
    })
      .then(async (r) => {
        const j = await r.json();
        if (!r.ok) throw new Error(t(j.error || "Could not price these dates"));
        setQuote(j);
      })
      .catch((e) => e.name !== "AbortError" && setQuoteError(e.message))
      .finally(() => setQuoting(false));
    return () => ctrl.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [checkIn, checkOut, guests, days, path, offer]);

  useEffect(() => {
    if (quote?.payment && !quote.payment.canSplit) setPayPlan("full");
  }, [quote]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setBookError("");
    try {
      const r = await fetch(method === "card" ? "/api/guesty/checkout" : "/api/guesty/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ path, checkIn, checkOut, guests, offer, paymentPlan: payPlan, ...form, acceptedTerms: agreedToTerms, termsVersion: BOOKING_TERMS_VERSION }),
      });
      const j = await r.json();
      if (!r.ok) throw new Error(t(j.error || "Booking failed"));
      if (method === "card" && j.url) {
        sessionStorage.setItem(SESSION_KEY, j.sessionId);
        window.location.assign(j.url);
        return; // keep the spinner while Stripe loads
      }
      setResult({ confirmationCode: j.confirmationCode, status: j.status });
      setStep("done");
    } catch (err) {
      setBookError((err as Error).message);
    } finally {
      setSubmitting(false);
    }
  };

  const months = useMemo(() => {
    const now = new Date();
    return [0, 1].map((i) => {
      const d = new Date(now.getFullYear(), now.getMonth() + monthOffset + i, 1);
      return { year: d.getFullYear(), month: d.getMonth(), cells: monthGrid(d.getFullYear(), d.getMonth()) };
    });
  }, [monthOffset]);

  // Keep the #book section so "Book direct" buttons still land somewhere useful.
  if (calError) {
    const stayBit =
      checkIn && checkOut
        ? `${formatDate(checkIn)} to ${formatDate(checkOut, { month: "short", day: "numeric", year: "numeric" })}, ${guests} guests`
        : "";
    const mailSubject = stayBit
      ? `Direct booking: ${propertyName} (${stayBit})`
      : `Direct booking: ${propertyName}`;
    const mailBody = stayBit
      ? `Hi,\n\nI would like to book ${propertyName} for ${stayBit}.\n\nThank you.`
      : `Hi,\n\nI would like to book ${propertyName}.\n\nThank you.`;
    return (
      <section id="book" translate={lang === "en" ? undefined : "no"} className={`mx-auto mb-16 max-w-6xl scroll-mt-28 px-4 sm:px-6 ${lang === "en" ? "" : "notranslate"}`} aria-labelledby="book-heading">
        <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-stone-200 sm:p-8">
          <h2 id="book-heading" className="text-2xl font-semibold tracking-tight text-stone-900">
            {t("Availability & direct booking")}
          </h2>
          <p className="mt-2 text-sm text-stone-600">
            {`The live calendar for ${propertyName} couldn't load just now. Email us these dates and we'll confirm availability and the direct rate.`}
          </p>
          {stayBit ? <p className="mt-2 text-sm font-medium text-stone-900">{stayBit}</p> : null}
          <div className="mt-4 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setCalAttempt((n) => n + 1)}
              className="rounded-full bg-stone-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-stone-700"
            >
              {t("Try again")}
            </button>
            <a
              href={`mailto:${FALLBACK_EMAIL}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(mailBody)}`}
              className="rounded-full px-5 py-2.5 text-sm font-medium text-stone-900 ring-1 ring-stone-300 hover:bg-stone-100"
            >
              Email {FALLBACK_EMAIL}
            </a>
            {airbnbLink ? (
              <a
                href={airbnbStayUrl(airbnbLink, checkIn, checkOut, guests)}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full px-5 py-2.5 text-sm font-medium text-stone-900 ring-1 ring-stone-300 hover:bg-stone-100"
              >
                {t("Check on Airbnb")}
              </a>
            ) : null}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="book" translate={lang === "en" ? undefined : "no"} className={`mx-auto mb-16 max-w-6xl scroll-mt-28 px-4 sm:px-6 ${lang === "en" ? "" : "notranslate"}`} aria-labelledby="book-heading">
      <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-stone-200 sm:p-8">
        <div className="flex items-start justify-between gap-3">
          <h2 id="book-heading" className="text-2xl font-semibold tracking-tight text-stone-900">
            {t("Availability & direct booking")}
          </h2>
          <CurrencyPicker className="mt-1" />
        </div>
        <p className="mt-1 text-sm text-stone-600">
          {bookingF.intro(lang, propertyName)}
        </p>
        <ContactHostButton
          className="mt-2"
          t={t}
          propertyName={propertyName}
          guests={guests}
          dates={
            checkIn && checkOut
              ? `${formatDate(checkIn)} – ${formatDate(checkOut, { month: "short", day: "numeric", year: "numeric" })}`
              : undefined
          }
        />
        {step !== "done" && step !== "confirming" && <LiveSyncNote className="mt-3" t={t} />}
        {notice && step !== "done" && step !== "confirming" && (
          <p className="mt-3 rounded-lg bg-amber-50 p-3 text-sm text-amber-900 ring-1 ring-amber-200" role="status">
            {notice}
          </p>
        )}

        {step === "confirming" ? (
          <p className="mt-6 flex items-center gap-2 text-stone-700">
            <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
            {t("Confirming your dates are still available, then completing payment…")}
          </p>
        ) : step === "done" && result ? (
          <div className="mt-6 rounded-xl bg-emerald-50 p-6 ring-1 ring-emerald-200">
            <p className="flex items-center gap-2 text-lg font-semibold text-emerald-900">
              <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
              {t(result.status === "confirmed" ? "Your booking is confirmed" : "Your dates are held")}
            </p>
            <p className="mt-2 text-emerald-900">
              {propertyName} · {checkIn && formatDate(checkIn)} – {checkOut && formatDate(checkOut, { month: "short", day: "numeric", year: "numeric" })} · {bookingF.guests(lang, guests)}
            </p>
            {result.confirmationCode && (
              <p className="mt-1 text-emerald-900">
                {t("Confirmation code:")} <strong>{result.confirmationCode}</strong>
              </p>
            )}
            <p className="mt-3 text-sm text-emerald-800">
              {result.paidByCard
                ? result.status === "confirmed"
                  ? result.paymentPlan === "deposit" && result.balanceDueDate
                    ? bookingF.depositThanks(lang, formatDate(result.balanceDueDate, { month: "short", day: "numeric", year: "numeric" }))
                    : t("Thank you, your card payment was received. A confirmation will be sent to your email shortly.")
                  : t("Your payment is processing. We'll email you as soon as it's confirmed.")
                : result.status === "confirmed"
                  ? t("A confirmation will be sent to your email shortly.")
                  : null}
            </p>
            <p className="mt-3 text-sm text-emerald-800">
              {t("Your dates are now blocked on every booking channel. Our Whistler team will be in touch to help plan your stay.")}
            </p>
            {!result.paidByCard && result.status !== "confirmed" && (
              <p className="mt-3 text-emerald-900">
                To pay by wire transfer, email us at{" "}
                <a
                  className="font-semibold underline"
                  href={`mailto:${wireEmail}?subject=${encodeURIComponent(`Wire payment – ${propertyName}${result.confirmationCode ? ` – ${result.confirmationCode}` : ""}`)}`}
                >
                  {wireEmail}
                </a>{" "}
                {result.confirmationCode ? <>with your confirmation code <strong>{result.confirmationCode}</strong> </> : null}
                and we'll send the wire details.
              </p>
            )}
          </div>
        ) : (
          <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_340px]">
            {/* Calendar */}
            <div>
              <div className="mb-3 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setMonthOffset((m) => Math.max(0, m - 1))}
                  disabled={monthOffset === 0}
                  className="rounded-full p-2 text-stone-700 hover:bg-stone-100 disabled:opacity-30"
                  aria-label={t("Previous month")}
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setMonthOffset((m) => Math.min(11, m + 1))}
                  disabled={monthOffset >= 11}
                  className="rounded-full p-2 text-stone-700 hover:bg-stone-100 disabled:opacity-30"
                  aria-label={t("Next month")}
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
              {!days ? (
                // Same height as a loaded month (label + weekdays + 6 rows), so
                // the page below does not jump when availability arrives.
                <p className="flex min-h-[22.75rem] items-center justify-center gap-2 text-stone-600">
                  <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> {t("Loading live availability…")}
                </p>
              ) : (
                <div className="grid gap-8 sm:grid-cols-2">
                  {months.map(({ year, month, cells }, mi) => (
                    <div key={`${year}-${month}`} className={mi === 1 ? "hidden sm:block" : ""}>
                      <p className="mb-2 text-center font-medium text-stone-900">
                        {new Date(year, month, 1).toLocaleDateString(dateLocale(lang), { month: "long", year: "numeric" })}
                      </p>
                      <div className="grid grid-cols-7 text-center text-xs text-stone-500">
                        {WEEKDAYS.map((w) => <div key={w} className="py-1">{w}</div>)}
                      </div>
                      {/* Room for 6 week rows in every month keeps the panel one height. */}
                      <div className="grid min-h-[19.25rem] grid-cols-7 content-start gap-y-1">
                        {cells.map((iso, i) => {
                          if (!iso) return <div key={`e${i}`} />;
                          const d = days.get(iso);
                          const past = iso < today;
                          const free = !past && !!d?.available;
                          const isStart = iso === checkIn;
                          const isEnd = iso === checkOut;
                          const inRange = !!checkIn && !!checkOut && iso > checkIn && iso < checkOut;
                          // A booked day can still be a check-out day.
                          const clickable =
                            free || (!!checkIn && !checkOut && iso > checkIn && !past);
                          return (
                            <button
                              key={iso}
                              type="button"
                              disabled={!clickable}
                              onClick={() => onDayClick(iso)}
                              aria-pressed={isStart || isEnd}
                              aria-label={`${formatDate(iso, { weekday: "long", month: "long", day: "numeric" })}${free ? "" : t(", unavailable")}`}
                              className={[
                                "flex h-12 flex-col items-center justify-center text-sm transition",
                                isStart || isEnd
                                  ? "rounded-lg bg-stone-900 text-white"
                                  : inRange
                                    ? "bg-stone-100 text-stone-900"
                                    : free
                                      ? "rounded-lg text-stone-900 hover:bg-stone-100"
                                      : "text-stone-300 line-through",
                                clickable ? "cursor-pointer" : "cursor-not-allowed",
                              ].join(" ")}
                            >
                              <span>{Number(iso.slice(8))}</span>
                              {free && d && !isStart && !isEnd && (
                                <span className="text-[10px] leading-none text-stone-500">
                                  {fmt(d.price, 0, { compact: true })}
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              )}
              {hint && <p className="mt-3 text-sm text-amber-800" role="status">{hint}</p>}
            </div>

            {/* Summary / booking */}
            <div className="space-y-4">
            <div className="rounded-xl bg-stone-50 p-5 ring-1 ring-stone-200">
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div className="rounded-lg bg-white p-3 ring-1 ring-stone-200">
                  <p className="text-xs uppercase tracking-wide text-stone-500">{t("Check-in")}</p>
                  <p className="font-medium text-stone-900">{checkIn ? formatDate(checkIn, { weekday: "short", month: "short", day: "numeric" }) : t("Select")}</p>
                </div>
                <div className="rounded-lg bg-white p-3 ring-1 ring-stone-200">
                  <p className="text-xs uppercase tracking-wide text-stone-500">{t("Check-out")}</p>
                  <p className="font-medium text-stone-900">{checkOut ? formatDate(checkOut, { weekday: "short", month: "short", day: "numeric" }) : t("Select")}</p>
                </div>
              </div>
              <label htmlFor="book-guests" className="mt-3 block text-xs uppercase tracking-wide text-stone-500">{t("Guests")}</label>
              <select id="book-guests" className={`${input} mt-1`} value={guests} onChange={(e) => setGuests(Number(e.target.value))}>
                {Array.from({ length: maxGuests }, (_, i) => i + 1).map((n) => (
                  <option key={n} value={n}>{bookingF.guests(lang, n)}</option>
                ))}
              </select>

              {quoting && (
                <p className="mt-4 flex items-center gap-2 text-sm text-stone-600">
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> {t("Getting your price…")}
                </p>
              )}
              {quoteError && <p className="mt-4 text-sm text-red-700" role="alert">{t(quoteError)}</p>}

              {quote && checkIn && checkOut && (
                <div className="mt-4 border-t border-stone-200 pt-4 text-sm">
                  {quote.lines.filter((l) => !l.isTax).map((l, i) => (
                    <div key={i} className="flex justify-between py-0.5 text-stone-700">
                      <span>{l.title === "Accommodation fare" ? bookingF.nights(lang, nights(checkIn, checkOut)) : lineTitle(lang, l.title)}</span>
                      <span>{money(l.amount)}</span>
                    </div>
                  ))}
                  {quote.lines.some((l) => l.isTax) && (
                    <div className="flex justify-between py-0.5 text-stone-700">
                      <span>{t("Taxes")}</span>
                      <span>{money(quote.lines.filter((l) => l.isTax).reduce((s, l) => s + l.amount, 0))}</span>
                    </div>
                  )}
                  <div className="mt-2 flex justify-between border-t border-stone-200 pt-2 text-base font-semibold text-stone-900">
                    <span>{t("Total")}</span>
                    <span>{money(grandTotal)}</span>
                  </div>
                  {!!quote.damageDeposit && (
                    <p className="mt-2 text-xs text-stone-600">
                      {bookingF.damageDeposit(lang, cadExact(quote.damageDeposit))}
                    </p>
                  )}
                  {method === "card" && quote.payment?.canSplit && (
                    <fieldset className="mt-3 space-y-2">
                      <legend className="mb-1 text-xs uppercase tracking-wide text-stone-500">{t("How you pay")}</legend>
                      <label className={`flex cursor-pointer gap-3 rounded-lg bg-white p-3 ring-1 ${payPlan === "full" ? "ring-stone-900" : "ring-stone-200"}`}>
                        <input type="radio" name="payPlan" className="mt-1" checked={payPlan === "full"} onChange={() => setPayPlan("full")} />
                        <span>
                          <span className="block font-medium text-stone-900">{t("Pay in full")}</span>
                          <span className="block text-xs text-stone-600">{bookingF.fullToday(lang, cadExact(quote.payment.totalWithCard))}</span>
                        </span>
                      </label>
                      <label className={`flex cursor-pointer gap-3 rounded-lg bg-white p-3 ring-1 ${payPlan === "deposit" ? "ring-stone-900" : "ring-stone-200"}`}>
                        <input type="radio" name="payPlan" className="mt-1" checked={payPlan === "deposit"} onChange={() => setPayPlan("deposit")} />
                        <span>
                          <span className="block font-medium text-stone-900">
                            {bookingF.depositTitle(lang, cadExact(quote.payment.depositNow), cadExact(quote.payment.balance), quote.payment.balanceDueDate ? formatDate(quote.payment.balanceDueDate, { month: "short", day: "numeric", year: "numeric" }) : "the scheduled date")}
                          </span>
                          <span className="block text-xs text-stone-600">
                            {bookingF.depositNote(lang)}
                          </span>
                        </span>
                      </label>
                    </fieldset>
                  )}
                  {method === "card" && quote.payment && !quote.payment.canSplit && (
                    <p className="mt-2 text-xs text-stone-500">
                      {t("Stays starting within 30 days are paid in full.")}
                    </p>
                  )}
                  {payPlan === "deposit" && quote.payment?.canSplit && (
                    <div className="mt-2 flex justify-between border-t border-stone-200 pt-2 text-sm font-semibold text-stone-900">
                      <span>{t("Due today")}</span>
                      <span>{money(quote.payment.depositNow)}</span>
                    </div>
                  )}
                  {converted && !atPayment ? (
                    <p className="mt-1 text-right text-[11px] leading-snug text-stone-500">
                      {bookingF.converted(lang, currencyLabel(currency), currency, payPlan === "deposit" && !!quote.payment?.canSplit)}
                      <strong className="font-semibold text-stone-700">{cadExact(dueToday)}</strong>.
                    </p>
                  ) : (
                    <p className="mt-0.5 text-right text-[11px] leading-snug text-stone-500">
                      {t("This total is in Canadian dollars.")}
                      {atPayment ? (
                        <>
                          {" "}
                          {bookingF.chargedCad(lang)}
                          <strong className="font-semibold text-stone-700">{cadExact(dueToday)}</strong>.
                        </>
                      ) : null}
                    </p>
                  )}

                  <DatesConfirmedNote t={t} />
                  {step === "dates" ? (
                    <button
                      type="button"
                      onClick={() => setStep("details")}
                      className="mt-4 w-full rounded-lg bg-stone-900 px-6 py-3 font-medium text-white hover:bg-stone-800"
                    >
                      {t("Book these dates")}
                    </button>
                  ) : (
                    <form onSubmit={submit} className="mt-4 space-y-2">
                      <div className="grid grid-cols-2 gap-2">
                        <input className={input} placeholder={t("First name")} autoComplete="given-name" required value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} />
                        <input className={input} placeholder={t("Last name")} autoComplete="family-name" required value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} />
                      </div>
                      <input className={input} type="email" placeholder={t("Email")} autoComplete="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                      <input className={input} type="tel" placeholder={t("Phone")} autoComplete="tel" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                      <textarea className={input} rows={2} placeholder={t("Anything we should know? (optional)")} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
                      {/* honeypot */}
                      <input type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
                      <fieldset className="space-y-2 pt-2">
                        <legend className="mb-1 text-xs uppercase tracking-wide text-stone-500">{t("Payment")}</legend>
                        {cardAvailable && !WIRE_ENABLED && (
                          <div className="rounded-lg bg-white p-3 ring-1 ring-stone-900">
                            <span className="block font-medium text-stone-900">
                              {payPlan === "deposit" && quote.payment?.canSplit
                                ? bookingF.payToday(lang, cadExact(quote.payment.depositNow))
                                : bookingF.payToday(lang, cadExact(grandTotal))}
                            </span>
                            <span className="block text-xs text-stone-600">
                              {t("Secure checkout with Stripe. We check the dates again right before taking payment.")}
                            </span>
                          </div>
                        )}
                        {!cardAvailable && !WIRE_ENABLED && (
                          <p className="rounded-lg bg-amber-50 p-3 text-sm text-amber-900 ring-1 ring-amber-200">
                            Online payment is unavailable right now. Please email{" "}
                            <a className="font-semibold underline" href={`mailto:${wireEmail}`}>{wireEmail}</a> to book these dates.
                          </p>
                        )}
                        {cardAvailable && WIRE_ENABLED && (
                          <label className={`flex cursor-pointer gap-3 rounded-lg bg-white p-3 ring-1 ${method === "card" ? "ring-stone-900" : "ring-stone-200"}`}>
                            <input type="radio" name="pay" className="mt-1" checked={method === "card"} onChange={() => setPayMethod("card")} />
                            <span>
                              <span className="block font-medium text-stone-900">
                                Pay by card
                              </span>
                              <span className="block text-xs text-stone-600">
                                Secure checkout with Stripe. Your booking is confirmed as soon as you pay.
                              </span>
                            </span>
                          </label>
                        )}
                        {WIRE_ENABLED && (
                        <label className={`flex cursor-pointer gap-3 rounded-lg bg-white p-3 ring-1 ${method === "wire" ? "ring-stone-900" : "ring-stone-200"}`}>
                          <input type="radio" name="pay" className="mt-1" checked={method === "wire"} onChange={() => setPayMethod("wire")} />
                          <span>
                            <span className="block font-medium text-stone-900">Pay by wire (email us)</span>
                            <span className="block text-xs text-stone-600">
                              We hold your dates, then you email {wireEmail} to arrange the wire.
                            </span>
                          </span>
                        </label>
                        )}
                      </fieldset>
                      <label className="flex cursor-pointer items-start gap-2 pt-1 text-sm text-stone-700">
                        <input
                          type="checkbox"
                          required
                          className="mt-0.5 h-4 w-4 shrink-0 accent-stone-900"
                          checked={agreedToTerms}
                          onChange={(e) => setAgreedToTerms(e.target.checked)}
                        />
                        <span>
                          {t("I agree to the")}{" "}
                          <a
                            href={BOOKING_TERMS_PATH}
                            target="_blank"
                            rel="noopener"
                            onClick={(e) => {
                              if (e.metaKey || e.ctrlKey || e.shiftKey) return;
                              e.preventDefault();
                              setShowTerms(true);
                            }}
                            className="font-medium text-stone-900 underline underline-offset-2"
                          >
                            {t("Booking Terms and Conditions")}
                          </a>
                        </span>
                      </label>
                      {bookError && <p className="text-sm text-red-700" role="alert">{t(bookError)}</p>}
                      <button
                        type="submit"
                        disabled={submitting || !agreedToTerms || (!cardAvailable && !WIRE_ENABLED)}
                        className="flex w-full items-center justify-center gap-2 rounded-lg bg-stone-900 px-6 py-3 font-medium text-white hover:bg-stone-800 disabled:opacity-60"
                      >
                        {submitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                        {method === "card"
                          ? payPlan === "deposit" && quote.payment?.canSplit
                            ? bookingF.continuePay(lang, cadExact(quote.payment.depositNow))
                            : t("Continue to secure payment")
                          : "Hold dates & pay by wire"}
                      </button>
                      <p className="text-xs text-stone-500">
                        {method === "card"
                          ? t("Dates stay open until payment is approved. If they get booked in the meantime, you won't be charged.")
                          : "Your dates are held as soon as you submit. Our team confirms once your wire arrives."}
                      </p>
                    </form>
                  )}
                </div>
              )}
              <BookDirectReasons
                t={t}
                includeVipConcierge={
                  includeVipConcierge ??
                  listingIncludesVipConcierge(
                    path.replace(/^\/listings\//, "").split("/")[0]
                  )
                }
              />
            </div>
            <GoogleReviewsCard t={t} />
            </div>
          </div>
        )}
      </div>
      {showTerms && termsHome && (
        <div
          className="fixed inset-0 z-[60] flex items-end justify-center bg-black/50 sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Booking Terms and Conditions"
          onClick={() => setShowTerms(false)}
        >
          <div
            className="flex max-h-[92vh] w-full max-w-2xl flex-col rounded-t-2xl bg-white shadow-xl sm:rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-stone-200 px-5 py-3">
              <h2 className="text-lg font-medium text-stone-900">Booking Terms and Conditions</h2>
              <button type="button" onClick={() => setShowTerms(false)} className="rounded px-2 py-1 text-sm text-stone-600 hover:bg-stone-100">
                Close
              </button>
            </div>
            <div className="overflow-y-auto px-5 py-4 text-sm">
              <BookingTermsBody home={termsHome} />
            </div>
            <div className="border-t border-stone-200 px-5 py-3">
              <button
                type="button"
                onClick={() => {
                  setAgreedToTerms(true);
                  setShowTerms(false);
                }}
                className="w-full rounded-lg bg-stone-900 px-6 py-3 font-medium text-white hover:bg-stone-800"
              >
                {t("I agree to the")} {t("Booking Terms and Conditions")}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
