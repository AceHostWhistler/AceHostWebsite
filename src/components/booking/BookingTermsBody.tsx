import { BOOKING_TERMS_INTRO, bookingTerms, rentalDetailRows, type TermsHome } from "@/data/bookingTerms";

/** The Booking Terms, filled in with the guest's home and stay when known. */
export default function BookingTermsBody({ home }: { home?: TermsHome }) {
  const rows = home ? rentalDetailRows(home) : [];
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
