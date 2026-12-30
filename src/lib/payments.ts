/**
 * Server-only payment settings for website direct bookings.
 *
 * Env:
 *   STRIPE_SECRET_KEY      sk_test_… / sk_live_…  (card payments are off without it)
 *   STRIPE_WEBHOOK_SECRET  whsec_… for /api/stripe/webhook
 *   CARD_FEE_PERCENT       folded into website accommodation (default 3); never shown as its own line.
 *                          Only for fixed-rate homes (Hygge Chalet; The Nest is set to 0). Homes priced by
 *                          Guesty use src/data/listings/websiteCardFees.ts.
 */
import Stripe from "stripe";
import nodemailer from "nodemailer";

/** Shown to guests who pay by wire. Same address as the contact page. */
export const BOOKINGS_EMAIL = "ben@acehost.ca";

/** Dates are held this long while the guest pays by card, then released. */
export const CHECKOUT_HOLD_MINUTES = 10;
/** Stripe Checkout sessions can't expire sooner than this; we expire them ourselves at CHECKOUT_HOLD_MINUTES. */
export const STRIPE_MIN_SESSION_MINUTES = 30;

let stripe: Stripe | null = null;

export function cardPaymentsEnabled(): boolean {
  return !!process.env.STRIPE_SECRET_KEY;
}

export function getStripe(): Stripe {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error("STRIPE_SECRET_KEY is not set");
  if (!stripe) stripe = new Stripe(key);
  return stripe;
}

export function cardFeePercent(): number {
  const raw = process.env.CARD_FEE_PERCENT;
  const n = raw === undefined || raw === "" ? 3 : Number(raw);
  return Number.isFinite(n) && n >= 0 && n <= 10 ? n : 3;
}

export function cardFee(total: number, pct = cardFeePercent()): number {
  return Math.round(total * pct) / 100;
}

function roundMoney(n: number): number {
  return Math.round(n * 100) / 100;
}

/** Nightly rate shown on the website calendar (same % as the folded accommodation amount). */
export function withWebsiteCardFee(price: number, pct = cardFeePercent()): number {
  return pct ? roundMoney(price * (1 + pct / 100)) : price;
}

type QuoteLike = {
  total: number;
  lines: { title: string; amount: number; isTax: boolean }[];
};

/**
 * Keep collecting the card-processing amount, but show it as accommodation.
 * Guesty / Airbnb rates are untouched; this only changes the website quote.
 */
export function foldCardFeeIntoQuote<T extends QuoteLike>(quote: T, pct = cardFeePercent()): T {
  const fee = cardFee(quote.total, pct);
  if (!fee) return quote;
  let folded = false;
  const lines = quote.lines.map((line) => {
    if (line.title !== "Accommodation fare") return line;
    folded = true;
    return { ...line, amount: roundMoney(line.amount + fee) };
  });
  if (!folded) {
    lines.unshift({ title: "Accommodation fare", amount: fee, isTax: false });
  }
  return { ...quote, lines, total: roundMoney(quote.total + fee) };
}

/** First card charge when the guest splits. Remainder is auto-charged later. */
export const DEPOSIT_PERCENT = 49;
/** Second charge runs this many days before check-in. */
export const BALANCE_DAYS_BEFORE = 30;

/** YYYY-MM-DD in America/Vancouver (the homes' timezone). */
export function pacificToday(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Vancouver",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

function addUtcDays(date: string, days: number): string {
  const d = new Date(`${date}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

/** Date the remaining 51% should be charged. */
export function balanceDueDate(checkIn: string): string {
  return addUtcDays(checkIn, -BALANCE_DAYS_BEFORE);
}

/** Split is offered only when the balance date is still in the future. */
export function canOfferSplit(checkIn: string): boolean {
  return balanceDueDate(checkIn) > pacificToday();
}

/** Split a dollar amount into 49% now / 51% later so the two parts add up. */
export function splitMoney(total: number): { now: number; later: number } {
  const minor = toMinor(total);
  const now = Math.round((minor * DEPOSIT_PERCENT) / 100);
  return { now: now / 100, later: (minor - now) / 100 };
}

export type CardQuote = {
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

/** Display figures for the booking panel. Checkout recomputes from a fresh quote. */
export function cardQuote(stayTotal: number, checkIn: string): CardQuote {
  const total = roundMoney(stayTotal);
  const split = splitMoney(total);
  const due = balanceDueDate(checkIn);
  const canSplit = due > pacificToday();
  return {
    card: cardPaymentsEnabled(),
    cardFeePercent: 0,
    cardFee: 0,
    totalWithCard: total,
    depositPercent: DEPOSIT_PERCENT,
    depositNow: split.now,
    balance: split.later,
    balanceDueDate: canSplit ? due : null,
    canSplit,
    wireEmail: BOOKINGS_EMAIL,
  };
}

/** Amount in the currency's minor unit (cents) for Stripe. */
export function toMinor(amount: number): number {
  return Math.round(amount * 100);
}

export function fromMinor(minor: number): number {
  return minor / 100;
}

export const money = (n: number, c: string) =>
  new Intl.NumberFormat("en-CA", { style: "currency", currency: c }).format(n);

export const esc = (s: string) =>
  s.replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!
  );

/** Email the AceHost team. Never throws: the booking is already in Guesty. */
export async function emailTeam(
  subject: string,
  html: string,
  replyTo?: string,
  attachments?: { filename: string; content: Buffer; contentType?: string }[]
) {
  if (!process.env.SMTP_USER || !process.env.SMTP_PASSWORD) return;
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD },
    });
    await transporter.sendMail({
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to: process.env.BOOKING_NOTIFY_EMAIL || process.env.SMTP_USER,
      replyTo,
      subject,
      html,
      ...(attachments?.length ? { attachments } : {}),
    });
  } catch (err) {
    console.error("[payments] team email failed", err);
  }
}
