/**
 * Signed booking agreement for website card bookings.
 *
 * Guests accept the Booking Terms by ticking a box and paying at checkout.
 * When the booking is paid, we turn that acceptance into a PDF: the rental
 * details, the full terms as the guest saw them, and when and from where
 * they accepted. It is attached to the team's "booking PAID" email and kept
 * in Stripe (the booking payment's metadata has agreementPdf, a link to it).
 */
import { PDFDocument, PDFFont, PDFPage, StandardFonts, rgb } from "pdf-lib";
import type Stripe from "stripe";
import {
  BOOKING_TERMS_INTRO,
  BOOKING_TERMS_VERSION,
  bookingTerms,
  rentalDetailRows,
  type TermsHome,
} from "@/data/bookingTerms";
import { getStripe } from "@/lib/payments";

type HomeDetails = { location: string; checkInTime: string; checkOutTime: string; maxGuests: number | null } | null;

/** Compact record of the acceptance, stored as one Stripe metadata value (max 500 chars). */
type Stored = {
  a: string; // accepted at (ISO)
  ip: string;
  l?: string; // location
  i?: string; // check-in time
  o?: string; // check-out time
  g?: number | null; // max guests
  T?: number; // total price incl. card fee
  t?: [string, number][]; // taxes
};

export function agreementMetadata(input: {
  acceptedAt: string;
  ip: string;
  home: HomeDetails;
  taxes: { title: string; amount: number }[];
  total: number;
}): string {
  const s: Stored = {
    a: input.acceptedAt,
    ip: input.ip.slice(0, 45),
    T: input.total,
    ...(input.home
      ? { l: input.home.location.slice(0, 60), i: input.home.checkInTime, o: input.home.checkOutTime, g: input.home.maxGuests }
      : {}),
    t: input.taxes.map((t) => [t.title.slice(0, 40), t.amount] as [string, number]),
  };
  let json = JSON.stringify(s);
  if (json.length > 500) json = JSON.stringify({ ...s, t: undefined });
  return json.slice(0, 500);
}

function parseStored(raw: string | undefined): Partial<Stored> {
  if (!raw) return {};
  try {
    return JSON.parse(raw) as Stored;
  } catch {
    return {};
  }
}

function nights(a: string, b: string) {
  return Math.round((Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)) / 86400_000);
}

const pacific = (iso: string) =>
  new Date(iso).toLocaleString("en-US", {
    timeZone: "America/Vancouver",
    dateStyle: "long",
    timeStyle: "short",
  }) + " Pacific time";

export type AgreementInput = {
  session: Stripe.Checkout.Session;
  pi: Stripe.PaymentIntent;
  meta: Stripe.Metadata;
};

export type Agreement = { filename: string; content: Buffer; url: string | null };

/** The home and stay as the guest saw them in the terms at checkout. */
function termsHome({ session, pi, meta: m }: AgreementInput): TermsHome {
  const s = parseStored(m.agreement);
  const currency = (session.currency ?? pi.currency ?? "cad").toUpperCase();
  const dueNow = (session.amount_total ?? pi.amount_received ?? 0) / 100;
  const balance = (Number(m.remaining) || 0) / 100;
  return {
    name: (m.property ?? "").replace(/^[A-Z]+ - /, ""),
    location: s.l,
    checkIn: m.checkIn,
    checkOut: m.checkOut,
    nights: nights(m.checkIn, m.checkOut),
    guests: Number(m.guests) || 0,
    maxGuests: s.g ?? null,
    checkInTime: s.i || "16:00",
    checkOutTime: s.o || "10:00",
    currency,
    total: s.T ?? Math.round((dueNow + balance) * 100) / 100,
    taxes: (s.t ?? []).map(([title, amount]) => ({ title, amount })),
    dueNow,
    balance: balance > 0 ? balance : undefined,
    balanceDueDate: balance > 0 ? m.balanceDueDate || null : null,
    guestName: `${m.firstName ?? ""} ${m.lastName ?? ""}`.trim() || session.customer_details?.name || undefined,
    damageDeposit: Number(m.depositAmount) || undefined,
  };
}

/* ---------- PDF ---------- */

const PAGE_W = 612; // US Letter
const PAGE_H = 792;
const MARGIN = 56;
const WIDTH = PAGE_W - MARGIN * 2;
const INK = rgb(0.12, 0.12, 0.12);
const MUTED = rgb(0.42, 0.42, 0.42);

const REPLACE: Record<string, string> = {
  "\u2192": "->",
  "\u2190": "<-",
  "\u2264": "<=",
  "\u2265": ">=",
  "\u00a0": " ",
  "\u202f": " ",
  "\u2009": " ",
  "\u2011": "-",
};

class Writer {
  page!: PDFPage;
  y = 0;
  pages: PDFPage[] = [];
  constructor(
    private doc: PDFDocument,
    public regular: PDFFont,
    public bold: PDFFont
  ) {
    this.newPage();
  }

  newPage() {
    this.page = this.doc.addPage([PAGE_W, PAGE_H]);
    this.pages.push(this.page);
    this.y = PAGE_H - MARGIN;
  }

  /** Keep only characters the standard fonts can draw. */
  clean(text: string) {
    const set = new Set(this.regular.getCharacterSet());
    return [...text].map((c) => (set.has(c.codePointAt(0)!) ? c : (REPLACE[c] ?? "?"))).join("");
  }

  lines(text: string, font: PDFFont, size: number, width: number) {
    const out: string[] = [];
    for (const para of this.clean(text).split("\n")) {
      let line = "";
      for (const word of para.split(/\s+/).filter(Boolean)) {
        const next = line ? `${line} ${word}` : word;
        if (font.widthOfTextAtSize(next, size) <= width || !line) line = next;
        else {
          out.push(line);
          line = word;
        }
      }
      out.push(line);
    }
    return out;
  }

  ensure(h: number) {
    if (this.y - h < MARGIN + 20) this.newPage();
  }

  text(text: string, o: { size?: number; font?: PDFFont; color?: ReturnType<typeof rgb>; x?: number; width?: number; gap?: number } = {}) {
    const size = o.size ?? 10;
    const font = o.font ?? this.regular;
    const x = o.x ?? MARGIN;
    const lh = size * 1.4;
    for (const line of this.lines(text, font, size, o.width ?? WIDTH - (x - MARGIN))) {
      this.ensure(lh);
      this.page.drawText(line, { x, y: this.y - size, size, font, color: o.color ?? INK });
      this.y -= lh;
    }
    this.y -= o.gap ?? 0;
  }

  /** Two-column key/value rows. */
  rows(rows: [string, string][], keyWidth = 120) {
    for (const [k, v] of rows) {
      const sub = k.startsWith("  ");
      const size = 9.5;
      const lh = size * 1.4;
      const vLines = this.lines(v, this.regular, size, WIDTH - keyWidth);
      this.ensure(lh * vLines.length);
      this.page.drawText(this.clean(k.trim()), {
        x: MARGIN + (sub ? 10 : 0),
        y: this.y - size,
        size,
        font: sub ? this.regular : this.bold,
        color: sub ? MUTED : INK,
      });
      for (const line of vLines) {
        this.page.drawText(line, { x: MARGIN + keyWidth, y: this.y - size, size, font: this.regular, color: sub ? MUTED : INK });
        this.y -= lh;
      }
    }
  }

  rule(gap = 10) {
    this.ensure(gap * 2);
    this.y -= gap;
    this.page.drawLine({
      start: { x: MARGIN, y: this.y },
      end: { x: PAGE_W - MARGIN, y: this.y },
      thickness: 0.5,
      color: rgb(0.8, 0.8, 0.8),
    });
    this.y -= gap;
  }
}

export async function agreementPdf(input: AgreementInput): Promise<Buffer> {
  const { pi, meta: m, session } = input;
  const home = termsHome(input);
  const s = parseStored(m.agreement);
  const version = (m.acceptedTerms ?? "").replace(/^yes, version\s*/, "") || BOOKING_TERMS_VERSION;
  const acceptedAt = s.a || new Date((session.created ?? pi.created) * 1000).toISOString();
  const email = m.guestEmail || session.customer_details?.email || "";
  const confirmation = m.guestyConfirmationCode || m.websiteConfirmationCode || "";

  const doc = await PDFDocument.create();
  doc.setTitle(`AceHost Booking Agreement - ${home.guestName ?? ""} - ${home.name}`);
  doc.setAuthor("AceHost Whistler Property Management Inc.");
  doc.setCreationDate(new Date());
  const w = new Writer(doc, await doc.embedFont(StandardFonts.Helvetica), await doc.embedFont(StandardFonts.HelveticaBold));

  w.text("AceHost Whistler", { size: 10, font: w.bold, color: MUTED });
  w.text("#216 - 4809 Spearhead Dr, Whistler, BC V8E 1E9, Canada  |  www.acehost.ca", { size: 8.5, color: MUTED, gap: 14 });
  w.text("Booking Agreement", { size: 20, font: w.bold, gap: 2 });
  w.text("Rental agreement accepted online at acehost.ca", { size: 10, color: MUTED });
  w.rule(10);

  w.text("Guest", { size: 11, font: w.bold, gap: 4 });
  w.rows([
    ["Name", home.guestName ?? ""],
    ["Email", email],
    ...(m.phone ? ([["Phone", m.phone]] as [string, string][]) : []),
    ...(confirmation ? ([["Confirmation", confirmation]] as [string, string][]) : []),
  ]);
  w.y -= 10;
  w.text("Rental details", { size: 11, font: w.bold, gap: 4 });
  w.rows(rentalDetailRows({ ...home, guestName: undefined }));
  w.rule(12);

  w.text("Booking Terms and Conditions", { size: 13, font: w.bold, gap: 6 });
  for (const p of BOOKING_TERMS_INTRO) w.text(p, { size: 9.5, gap: 5 });
  for (const section of bookingTerms(home)) {
    w.y -= 6;
    w.ensure(40);
    w.text(section.title, { size: 10.5, font: w.bold, gap: 3 });
    for (const p of section.paragraphs) w.text(p, { size: 9.5, gap: 5 });
  }

  w.ensure(190); // keep the whole acceptance block on one page
  w.rule(12);
  w.text("Acceptance", { size: 11, font: w.bold, gap: 4 });
  w.text(
    `${home.guestName ?? "The guest"} accepted these Booking Terms and Conditions electronically by ticking "I agree to the Booking Terms and Conditions" on acehost.ca and then paying by card, which authorized the payments and damage deposit hold described above.`,
    { size: 9.5, gap: 6 }
  );
  w.rows([
    ["Accepted by", `${home.guestName ?? ""}${email ? ` (${email})` : ""}`],
    ["Accepted on", pacific(acceptedAt)],
    ...(s.ip ? ([["IP address", s.ip]] as [string, string][]) : []),
    ["Terms version", version],
    ["Stripe payment", pi.id],
  ]);

  const total = w.pages.length;
  w.pages.forEach((p, i) =>
    p.drawText(w.clean(`AceHost Booking Agreement  |  ${home.guestName ?? ""}  |  ${home.name}  |  Page ${i + 1} of ${total}`), {
      x: MARGIN,
      y: MARGIN - 24,
      size: 7.5,
      font: w.regular,
      color: MUTED,
    })
  );

  return Buffer.from(await doc.save());
}

export function agreementFilename({ meta: m }: AgreementInput) {
  const part = (s: string) => s.replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const name = part((m.property ?? "").replace(/^[A-Z]+ - /, ""));
  return `Booking-Agreement-${part(m.lastName ?? "") || "Guest"}-${name}-${m.checkIn ?? ""}.pdf`;
}

/**
 * Build the agreement and keep a copy in Stripe (link saved on the booking
 * payment as agreementPdf). Never throws: a booking must not fail over this.
 */
export async function createAgreement(input: AgreementInput): Promise<Agreement | null> {
  let content: Buffer;
  try {
    content = await agreementPdf(input);
  } catch (err) {
    console.error("[agreement] pdf", input.pi.id, err);
    return null;
  }
  const filename = agreementFilename(input);
  let url: string | null = input.pi.metadata?.agreementPdf || null;
  if (!url) {
    try {
      const stripe = getStripe();
      const file = await stripe.files.create({
        purpose: "dispute_evidence",
        file: { data: content, name: filename, type: "application/pdf" },
      });
      const link = await stripe.fileLinks.create({ file: file.id });
      url = link.url ?? null;
      await stripe.paymentIntents.update(input.pi.id, {
        metadata: { agreementFile: file.id, ...(url ? { agreementPdf: url } : {}) },
      });
    } catch (err) {
      console.error("[agreement] stripe copy", input.pi.id, err);
    }
  }
  return { filename, content, url };
}
