/**
 * Second charge for split website bookings.
 * Stripe holds the card and charges 51% 30 days before arrival.
 * Guesty only records the payment; it never processes the card.
 */
import { recordReservationPayment, WEBSITE_SOURCE } from "@/lib/guesty/booking";
import { emailTeam, esc, fromMinor, getStripe, money, pacificToday } from "@/lib/payments";

export const BALANCE_META_PLAN = "deposit-balance";

type ScheduleArgs = {
  customerId: string;
  paymentMethodId: string | null;
  remainingMinor: number;
  currency: string;
  dueDate: string;
  metadata: Record<string, string>;
  description: string;
};

export async function scheduleBalanceInvoice(args: ScheduleArgs): Promise<string> {
  const stripe = getStripe();
  if (args.paymentMethodId) {
    await stripe.customers.update(args.customerId, {
      invoice_settings: { default_payment_method: args.paymentMethodId },
    });
  }

  const invoice = await stripe.invoices.create({
    customer: args.customerId,
    collection_method: args.paymentMethodId ? "charge_automatically" : "send_invoice",
    ...(args.paymentMethodId ? {} : { days_until_due: 7 }),
    auto_advance: false,
    pending_invoice_items_behavior: "exclude",
    metadata: {
      guestyReservationId: args.metadata.guestyReservationId ?? "",
      guestyConfirmationCode: args.metadata.guestyConfirmationCode ?? "",
      websiteDirect: args.metadata.websiteDirect ?? "",
      websiteConfirmationCode: args.metadata.websiteConfirmationCode ?? "",
      property: args.metadata.property ?? "",
      checkIn: args.metadata.checkIn ?? "",
      checkOut: args.metadata.checkOut ?? "",
      stayBalance: args.metadata.stayBalance ?? "",
      cardFee: args.metadata.cardFee ?? "",
      paymentPlan: BALANCE_META_PLAN,
      source: WEBSITE_SOURCE,
      balanceDueDate: args.dueDate,
    },
  });

  await stripe.invoiceItems.create({
    customer: args.customerId,
    invoice: invoice.id,
    amount: args.remainingMinor,
    currency: args.currency,
    description: args.description.slice(0, 500),
  });

  return invoice.id;
}

/** Finalize draft balance invoices whose due date has arrived. */
export async function chargeDueBalances(): Promise<{ charged: number; failed: number; skipped: number }> {
  const stripe = getStripe();
  const today = pacificToday();
  let charged = 0;
  let failed = 0;
  let skipped = 0;
  let startingAfter: string | undefined;

  for (;;) {
    const page = await stripe.invoices.list({
      status: "draft",
      limit: 100,
      ...(startingAfter ? { starting_after: startingAfter } : {}),
    });
    for (const inv of page.data) {
      if (inv.metadata?.paymentPlan !== BALANCE_META_PLAN) {
        skipped += 1;
        continue;
      }
      if ((inv.metadata.balanceDueDate ?? "") > today) {
        skipped += 1;
        continue;
      }
      try {
        // Drafts are created with auto_advance off so they wait for the due date.
        // It must be turned on here or Stripe opens the invoice without charging the card.
        await stripe.invoices.finalizeInvoice(inv.id, { auto_advance: true });
        charged += 1;
      } catch (err) {
        failed += 1;
        console.error("[stripe] finalize balance invoice", inv.id, err);
        const currency = (inv.currency ?? "cad").toUpperCase();
        await emailTeam(
          `ACTION NEEDED: could not charge stay balance - ${inv.metadata.property ?? ""} - ${inv.metadata.checkIn ?? ""}`,
          `<h2>Scheduled balance charge failed to start</h2>
           <p>Stripe invoice <strong>${esc(inv.id)}</strong> could not be finalized.
           Please charge the guest in Stripe or send them the invoice link.</p>
           <p><strong>Property:</strong> ${esc(inv.metadata.property ?? "")}<br/>
           <strong>Dates:</strong> ${esc(inv.metadata.checkIn ?? "")} to ${esc(inv.metadata.checkOut ?? "")}<br/>
           <strong>Amount:</strong> ${money(fromMinor(inv.amount_due ?? 0), currency)}<br/>
           <strong>Guesty:</strong> ${esc(inv.metadata.guestyConfirmationCode || inv.metadata.guestyReservationId || "")}</p>`
        );
      }
    }
    if (!page.has_more) break;
    startingAfter = page.data.at(-1)?.id;
    if (!startingAfter) break;
  }

  return { charged, failed, skipped };
}

export async function recordBalancePayment(invoice: {
  id: string;
  amount_paid: number | null;
  currency: string | null;
  metadata: Record<string, string> | null;
  payment_intent?: string | { id: string } | null;
}): Promise<void> {
  const m = invoice.metadata ?? {};
  if (m.paymentPlan !== BALANCE_META_PLAN) return;
  if (m.guestyBalanceRecorded === "1" || m.websiteBalanceRecorded === "1") return;
  const reservationId = m.guestyReservationId;
  if (!reservationId) {
    if (m.websiteDirect !== "1") return;
    const stripe = getStripe();
    const currency = (invoice.currency ?? "cad").toUpperCase();
    const piId =
      typeof invoice.payment_intent === "string"
        ? invoice.payment_intent
        : invoice.payment_intent?.id;
    await stripe.invoices.update(invoice.id, { metadata: { websiteBalanceRecorded: "1" } });
    await emailTeam(
      `Website-only booking balance PAID - ${m.property} - ${m.checkIn} to ${m.checkOut}`,
      `<h2>Remaining 51% received</h2>
       <p>Website-only confirmation <strong>${esc(m.websiteConfirmationCode || "")}</strong>.
       This stay is not in Guesty.</p>
       <p><strong>Property:</strong> ${esc(m.property ?? "")}<br/>
       <strong>Dates:</strong> ${esc(m.checkIn ?? "")} to ${esc(m.checkOut ?? "")}<br/>
       <strong>Paid:</strong> ${money(fromMinor(invoice.amount_paid ?? 0), currency)}<br/>
       <strong>Stripe:</strong> ${esc(piId ?? invoice.id)}</p>`
    );
    return;
  }

  const stayBalance = Number(m.stayBalance);
  const amount = Number.isFinite(stayBalance) && stayBalance > 0 ? stayBalance : fromMinor(invoice.amount_paid ?? 0);
  const currency = (invoice.currency ?? "cad").toUpperCase();
  const piId =
    typeof invoice.payment_intent === "string"
      ? invoice.payment_intent
      : invoice.payment_intent?.id;

  await recordReservationPayment({
    reservationId,
    amount,
    confirmationCode: m.guestyConfirmationCode || undefined,
    note: `Balance paid by card on acehost.ca via Stripe (${piId ?? invoice.id}).`,
  });

  const stripe = getStripe();
  await stripe.invoices.update(invoice.id, { metadata: { guestyBalanceRecorded: "1" } });

  await emailTeam(
    `Website booking balance PAID - ${m.property} - ${m.checkIn} to ${m.checkOut}`,
    `<h2>Remaining 51% received</h2>
     <p>Guesty reservation <strong>${esc(m.guestyConfirmationCode || reservationId)}</strong>
     now has the balance recorded as a Stripe payment (not charged through Guesty).</p>
     <p><strong>Property:</strong> ${esc(m.property ?? "")}<br/>
     <strong>Dates:</strong> ${esc(m.checkIn ?? "")} to ${esc(m.checkOut ?? "")}<br/>
     <strong>Paid:</strong> ${money(fromMinor(invoice.amount_paid ?? 0), currency)}<br/>
     <strong>Stripe:</strong> ${esc(piId ?? invoice.id)}</p>`
  );
}
