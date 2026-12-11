import { useRouter } from "next/router";
import { useState } from "react";
import { Search } from "lucide-react";
import { addDaysISO, todayISO } from "./dates";

type Props = {
  initialCheckIn?: string;
  initialCheckOut?: string;
  initialGuests?: number;
  /** "stacked" for narrow sidebars, "inline" for a full-width bar */
  layout?: "stacked" | "inline";
};

const field =
  "w-full rounded-lg border border-stone-300 bg-white px-3 py-2.5 text-sm text-stone-900 focus:border-stone-900 focus:outline-none focus:ring-1 focus:ring-stone-900";
const label = "mb-1 block text-xs font-medium uppercase tracking-wide text-stone-500";

/** Date + guests search that opens /book with live Guesty availability. */
export default function StaySearchForm({
  initialCheckIn = "",
  initialCheckOut = "",
  initialGuests = 2,
  layout = "stacked",
}: Props) {
  const router = useRouter();
  const [checkIn, setCheckIn] = useState(initialCheckIn);
  const [checkOut, setCheckOut] = useState(initialCheckOut);
  const [guests, setGuests] = useState(initialGuests);
  const [error, setError] = useState("");
  const minIn = todayISO();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!checkIn || !checkOut) return setError("Choose check-in and check-out dates.");
    if (checkOut <= checkIn) return setError("Check-out must be after check-in.");
    setError("");
    router.push({ pathname: "/book", query: { checkIn, checkOut, guests } });
  };

  const inline = layout === "inline";
  return (
    <form onSubmit={submit} noValidate>
      <div className={inline ? "grid gap-3 sm:grid-cols-[1fr_1fr_120px_auto] sm:items-end" : "grid grid-cols-2 gap-3"}>
        <div>
          <label htmlFor="stay-checkin" className={label}>Check-in</label>
          <input
            id="stay-checkin"
            type="date"
            className={field}
            min={minIn}
            value={checkIn}
            onChange={(e) => {
              setCheckIn(e.target.value);
              if (!checkOut || checkOut <= e.target.value) setCheckOut(addDaysISO(e.target.value, 3));
            }}
          />
        </div>
        <div>
          <label htmlFor="stay-checkout" className={label}>Check-out</label>
          <input
            id="stay-checkout"
            type="date"
            className={field}
            min={checkIn ? addDaysISO(checkIn, 1) : minIn}
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
          />
        </div>
        <div className={inline ? "" : "col-span-2"}>
          <label htmlFor="stay-guests" className={label}>Guests</label>
          <select
            id="stay-guests"
            className={field}
            value={guests}
            onChange={(e) => setGuests(Number(e.target.value))}
          >
            {Array.from({ length: 20 }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>
                {n} {n === 1 ? "guest" : "guests"}
              </option>
            ))}
          </select>
        </div>
        <button
          type="submit"
          className={`${inline ? "" : "col-span-2"} flex items-center justify-center gap-2 rounded-lg bg-stone-900 px-6 py-3 text-sm font-medium text-white shadow-sm transition-all hover:bg-stone-800 active:scale-[0.99]`}
        >
          <Search className="h-4 w-4" aria-hidden="true" />
          Search availability
        </button>
      </div>
      {error && <p className="mt-2 text-sm text-red-700" role="alert">{error}</p>}
    </form>
  );
}
