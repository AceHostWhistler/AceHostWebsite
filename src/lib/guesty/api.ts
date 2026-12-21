import type { NextApiRequest, NextApiResponse } from "next";
import { z, ZodError } from "zod";
import { GuestyError } from "./client";

/** Turn any thrown error into a safe JSON response (no Guesty internals leak). */
export function sendError(res: NextApiResponse, err: unknown) {
  if (err instanceof ZodError) {
    return res.status(400).json({ error: err.issues[0]?.message ?? "Invalid request" });
  }
  // Stripe "no such checkout session" etc.
  const stripeErr = err as { type?: string; statusCode?: number; code?: string };
  if (stripeErr?.type === "StripeInvalidRequestError" && stripeErr.statusCode === 404) {
    return res.status(404).json({ error: "Not found" });
  }
  if (err instanceof GuestyError && err.status === 400) {
    return res.status(400).json({ error: err.message });
  }
  console.error("[guesty api]", err);
  return res
    .status(502)
    .json({ error: "Live availability is temporarily unavailable. Please try again or contact us." });
}

/** Body shared by quote and book routes. */
export const StayBody = z.object({
  path: z.string().startsWith("/"),
  checkIn: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a check-in date"),
  checkOut: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a check-out date"),
  guests: z.coerce.number().int().min(1).max(30),
  /** Private offer token (/offers/<token>); ignored unless it matches the home. */
  offer: z.string().trim().max(64).optional(),
});

/** Guest details for a booking (wire or card). */
export const BookBody = StayBody.extend({
  firstName: z.string().trim().min(1, "First name is required").max(80),
  lastName: z.string().trim().min(1, "Last name is required").max(80),
  email: z.string().trim().email("Enter a valid email"),
  phone: z.string().trim().min(7, "Enter a phone number").max(30),
  message: z.string().trim().max(2000).optional().default(""),
  /** Honeypot: real visitors never fill this. */
  company: z.string().optional().default(""),
  /** Card checkout: pay everything now, or 49% now and 51% later. */
  paymentPlan: z.enum(["full", "deposit"]).optional().default("full"),
  /** The guest ticked "I agree to the Booking Terms and Conditions". */
  acceptedTerms: z.literal(true, { error: "Please agree to the Booking Terms and Conditions to book." }),
  termsVersion: z.string().trim().max(40).optional().default(""),
});

export function clientIp(req: NextApiRequest): string {
  return (
    (req.headers["x-forwarded-for"] as string | undefined)?.split(",")[0]?.trim() ||
    req.socket.remoteAddress ||
    "unknown"
  );
}

/* Light per-instance throttle against scripted date-blocking (shared by the
   wire and card booking routes). */
const recent = new Map<string, number[]>();
export function throttled(ip: string): boolean {
  const now = Date.now();
  const hits = (recent.get(ip) ?? []).filter((t) => now - t < 60 * 60 * 1000);
  hits.push(now);
  recent.set(ip, hits);
  return hits.length > 5;
}
