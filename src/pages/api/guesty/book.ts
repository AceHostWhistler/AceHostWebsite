import type { NextApiRequest, NextApiResponse } from "next";
import nodemailer from "nodemailer";
import {
  createQuote,
  createReservationFromQuote,
  nightsBetween,
  WEBSITE_SOURCE,
} from "@/lib/guesty/booking";
import { guestyListingForPath } from "@/data/guestyListingMap";
import { websiteDirectForPath } from "@/data/listings/websiteDirectBookings";
import { BookBody, clientIp, sendError, throttled } from "@/lib/guesty/api";
import { BOOKINGS_EMAIL } from "@/lib/payments";
import { secretOfferCoupon, secretOfferForPath } from "@/data/listings/secretOffers";

const money = (n: number, c: string) =>
  new Intl.NumberFormat("en-CA", { style: "currency", currency: c }).format(n);

/**
 * POST /api/guesty/book
 * Creates a reservation in Guesty (source "Website"), which blocks the dates
 * on every channel, then emails the AceHost team.
 */
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") return res.status(405).end();
  // Wire bookings are paused for now; guests pay by card (/api/guesty/checkout).
  if (process.env.WIRE_BOOKINGS_ENABLED !== "true") {
    return res.status(403).json({ error: "Please book by card, or email us to arrange another payment method." });
  }
  try {
    const body = BookBody.parse(req.body);
    if (body.company) return res.status(200).json({ ok: true }); // bot

    if (throttled(clientIp(req))) {
      return res.status(429).json({ error: "Too many booking attempts. Please contact us directly." });
    }

    if (websiteDirectForPath(body.path)) {
      return res.status(403).json({ error: "Please book this stay by card." });
    }
    const listing = guestyListingForPath(body.path);
    if (!listing) return res.status(404).json({ error: "This property can't be booked online" });

    // Fresh quote right before booking so price and availability are current.
    const offer = secretOfferForPath(body.offer, body.path);
    const quote = await createQuote(
      listing.guestyId,
      body.checkIn,
      body.checkOut,
      body.guests,
      secretOfferCoupon(offer)
    );
    const booking = await createReservationFromQuote(quote, {
      firstName: body.firstName,
      lastName: body.lastName,
      email: body.email,
      phone: body.phone,
    });

    // Team alert. Awaited (serverless may freeze after responding) but a
    // failure never fails the booking — it is already in Guesty.
    await notifyTeam({
      ...body,
      listingName: offer ? `${listing.nickname} (${offer.name}, coupon ${offer.couponCode})` : listing.nickname,
      quote,
      booking,
    }).catch((err) =>
      console.error("[guesty book] team email failed", err)
    );

    return res.status(200).json({
      ok: true,
      confirmationCode: booking.confirmationCode ?? null,
      status: booking.status,
      currency: quote.currency,
      total: quote.total,
      wireEmail: BOOKINGS_EMAIL,
    });
  } catch (err) {
    return sendError(res, err);
  }
}

async function notifyTeam(d: {
  listingName: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  message: string;
  quote: Awaited<ReturnType<typeof createQuote>>;
  booking: Awaited<ReturnType<typeof createReservationFromQuote>>;
}) {
  if (!process.env.SMTP_USER || !process.env.SMTP_PASSWORD) return;
  const esc = (s: string) =>
    s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD },
  });
  const nights = nightsBetween(d.checkIn, d.checkOut);
  await transporter.sendMail({
    from: process.env.SMTP_FROM || process.env.SMTP_USER,
    to: process.env.BOOKING_NOTIFY_EMAIL || process.env.SMTP_USER,
    replyTo: d.email,
    subject: `New website booking, wire (${d.booking.status}) – ${d.listingName} – ${d.checkIn} → ${d.checkOut}`,
    html: `
      <h2>New direct booking from acehost.ca</h2>
      <p>Created in Guesty as <strong>${esc(d.booking.status)}</strong>, source <strong>${WEBSITE_SOURCE}</strong>.
      Confirmation code: <strong>${esc(d.booking.confirmationCode ?? "n/a")}</strong></p>
      <p><strong>Property:</strong> ${esc(d.listingName)}<br/>
      <strong>Dates:</strong> ${d.checkIn} → ${d.checkOut} (${nights} nights)<br/>
      <strong>Guests:</strong> ${d.guests}<br/>
      <strong>Quoted total:</strong> ${money(d.quote.total, d.quote.currency)}</p>
      <p><strong>Guest:</strong> ${esc(d.firstName)} ${esc(d.lastName)}<br/>
      <strong>Email:</strong> ${esc(d.email)}<br/>
      <strong>Phone:</strong> ${esc(d.phone)}</p>
      ${d.message ? `<p><strong>Message:</strong><br/>${esc(d.message).replace(/\n/g, "<br/>")}</p>` : ""}
      ${d.booking.status === "reserved" ? `<p><em>Dates are held. The guest chose to <strong>pay by wire</strong> and was asked to email ${BOOKINGS_EMAIL} to arrange it. Confirm the reservation in Guesty once the wire arrives.</em></p>` : ""}
    `,
  });
}
