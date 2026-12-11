/**
 * Server-only payment settings for website direct bookings.
 *
 * Env:
 *   STRIPE_SECRET_KEY      sk_test_… / sk_live_…  (card payments are off without it)
 *   STRIPE_WEBHOOK_SECRET  whsec_… for /api/stripe/webhook
 *   CARD_FEE_PERCENT       card processing fee passed to the guest (default 3)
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

export function cardFee(total: number): number {
  return Math.round(total * cardFeePercent()) / 100;
}

/** Amount in the currency's minor unit (cents) for Stripe. */
export function toMinor(amount: number): number {
  return Math.round(amount * 100);
}

export const money = (n: number, c: string) =>
  new Intl.NumberFormat("en-CA", { style: "currency", currency: c }).format(n);

export const esc = (s: string) =>
  s.replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!
  );

/** Email the AceHost team. Never throws: the booking is already in Guesty. */
export async function emailTeam(subject: string, html: string, replyTo?: string) {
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
    });
  } catch (err) {
    console.error("[payments] team email failed", err);
  }
}
