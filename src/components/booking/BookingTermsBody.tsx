import { depositHoldDate as depositFrom, depositReleaseDate as depositTo } from "@/data/listings/damageDeposits";
import { BOOKING_TERMS_INTRO, bookingTerms, longDate, money, termsClock, type TermsHome } from "@/data/bookingTerms";

/** The Booking Terms, filled in with the guest's home and stay when known. */
export default function BookingTermsBody({ home }: { home?: TermsHome }) {
  const rows: [string, string][] = home
    ? [
        ...(home.guestName ? ([["Guest", home.guestName]] as [string, string][]) : []),
        ["Home", home.name],
        ...(home.location ? ([["Location", home.location]] as [string, string][]) : []),
        ["Arrival", `${longDate(home.checkIn)}, from ${termsClock(home.checkInTime)}`],
        ["Departure", `${longDate(home.checkOut)}, by ${termsClock(home.checkOutTime)}`],
        ["Guests", `${home.guests}${home.maxGuests ? ` (maximum ${home.maxGuests})` : ""}`],
        ["Total price", `${money(home.total, home.currency)}, including cleaning and taxes`],
        ...home.taxes.map((t) => [`  ${t.title}`, money(t.amount, home.currency)] as [string, string]),
        [
          "Payment",
          home.balance && home.balanceDueDate
            ? `${money(home.dueNow, home.currency)} today, ${money(home.balance, home.currency)} on ${longDate(home.balanceDueDate)}`
            : `${money(home.dueNow, home.currency)} today`,
        ],
        ...(home.damageDeposit
          ? ([["Damage deposit", `${money(home.damageDeposit, home.currency)} card hold from ${longDate(depositFrom(home.checkIn))}, released ${longDate(depositTo(home.checkOut))}`]] as [string, string][])
          : []),
      ]
    : [];
  return (
    <div className="text-gray-700">
      {home && (
        <div className="mb-8 rounded-lg bg-stone-50 p-4 ring-1 ring-stone-200">
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-stone-600">Rental details</h2>
          <dl className="grid grid-cols-[max-content_1fr] gap-x-4 gap-y-1 text-sm">
            {rows.map(([k, v]) => (
              <div key={k} className="contents">
                <dt className={k.startsWith("  ") ? "pl-3 text-stone-500" : "font-medium text-stone-900"}>{k.trim()}</dt>
                <dd className={k.startsWith("  ") ? "text-stone-500" : ""}>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}
      <div className="space-y-4">
        {BOOKING_TERMS_INTRO.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
      {bookingTerms(home).map((s) => (
        <section key={s.title} className="mt-8">
          <h2 className="mb-3 text-lg font-medium text-gray-900">{s.title}</h2>
          <div className="space-y-3">
            {s.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
