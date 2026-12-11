import { useRouter } from "next/router";
import { useId, useState } from "react";
import { CalendarDays, Loader2, Search } from "lucide-react";
import DateRangeCalendar from "./DateRangeCalendar";
import { formatDate, nights } from "./dates";

type Props = {
  initialCheckIn?: string;
  initialCheckOut?: string;
  initialGuests?: number;
  /** "stacked" shows the calendar open; "inline" is a compact bar that opens it on click. */
  layout?: "stacked" | "inline";
  /** Show results in place instead of going to /book. */
  onSearch?: (stay: { checkIn: string; checkOut: string; guests: number }) => void;
  /** Parent-controlled spinner, e.g. while live results are still loading. */
  searching?: boolean;
};

const MAX_NIGHTS = 90;

const label = "mb-1 block text-xs font-medium uppercase tracking-wide text-stone-500";
const select =
  "w-full rounded-lg border border-stone-300 bg-white px-3 py-2.5 text-sm text-stone-900 focus:border-stone-900 focus:outline-none focus:ring-1 focus:ring-stone-900";

/** Calendar + guests search that opens /book with live Guesty availability. */
export default function StaySearchForm({
  initialCheckIn = "",
  initialCheckOut = "",
  initialGuests = 2,
  layout = "stacked",
  onSearch,
  searching = false,
}: Props) {
  const router = useRouter();
  const inline = layout === "inline";
  const [checkIn, setCheckIn] = useState(initialCheckIn);
  const [checkOut, setCheckOut] = useState(initialCheckOut);
  const [guests, setGuests] = useState(initialGuests);
  const [open, setOpen] = useState(!inline);
  const [error, setError] = useState("");
  const [navigating, setNavigating] = useState(false);
  const guestsId = useId();
  const busy = searching || navigating;

  const stay = checkIn && checkOut ? nights(checkIn, checkOut) : 0;

  const onDates = (ci: string, co: string) => {
    setCheckIn(ci);
    setCheckOut(co);
    setError("");
    if (co && nights(ci, co) > MAX_NIGHTS) {
      setError(`Online bookings are up to ${MAX_NIGHTS} nights. Please contact us for longer stays.`);
    } else if (co && inline) {
      setOpen(false);
    }
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!checkIn || !checkOut) {
      setOpen(true);
      return setError(checkIn ? "Now choose your check-out date." : "Choose your check-in date on the calendar.");
    }
    if (stay > MAX_NIGHTS) return;
    setError("");
    if (onSearch) {
      onSearch({ checkIn, checkOut, guests });
      return;
    }
    setNavigating(true);
    try {
      await router.push({ pathname: "/book", query: { checkIn, checkOut, guests } });
    } finally {
      setNavigating(false);
    }
  };

  const summary = (
    <button
      type="button"
      onClick={() => setOpen((o) => !o)}
      aria-expanded={open}
      className="grid w-full grid-cols-2 overflow-hidden rounded-lg border border-stone-300 bg-white text-left transition-colors hover:border-stone-900"
    >
      <span className="border-r border-stone-300 px-3 py-2">
        <span className="block text-[10px] font-semibold uppercase tracking-wide text-stone-500">Check-in</span>
        <span className={`block text-sm ${checkIn ? "text-stone-900" : "text-stone-400"}`}>
          {checkIn ? formatDate(checkIn, { weekday: "short", month: "short", day: "numeric" }) : "Add date"}
        </span>
      </span>
      <span className="px-3 py-2">
        <span className="block text-[10px] font-semibold uppercase tracking-wide text-stone-500">Check-out</span>
        <span className={`block text-sm ${checkOut ? "text-stone-900" : "text-stone-400"}`}>
          {checkOut ? formatDate(checkOut, { weekday: "short", month: "short", day: "numeric" }) : "Add date"}
        </span>
      </span>
    </button>
  );

  const guestsField = (
    <div>
      <label htmlFor={guestsId} className={label}>Guests</label>
      <select id={guestsId} className={select} value={guests} onChange={(e) => setGuests(Number(e.target.value))}>
        {Array.from({ length: 20 }, (_, i) => i + 1).map((n) => (
          <option key={n} value={n}>
            {n} {n === 1 ? "guest" : "guests"}
          </option>
        ))}
      </select>
    </div>
  );

  const searchButton = (
    <button
      type="submit"
      disabled={busy}
      aria-busy={busy}
      className="flex items-center justify-center gap-2 rounded-lg bg-stone-900 px-6 py-3 text-sm font-medium text-white shadow-sm transition-all hover:bg-stone-800 active:scale-[0.99] disabled:opacity-80"
    >
      {busy ? (
        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
      ) : (
        <Search className="h-4 w-4" aria-hidden="true" />
      )}
      {busy ? "Searching…" : "Search availability"}
    </button>
  );

  const calendar = (
    <div className={inline ? "mt-3 rounded-xl border border-stone-200 bg-white p-4 shadow-lg" : ""}>
      <div className="mb-3 flex items-center justify-between gap-3 text-sm">
        <p className="flex items-center gap-2 font-medium text-stone-900">
          <CalendarDays className="h-4 w-4 text-stone-500" aria-hidden="true" />
          {stay > 0
            ? `${stay} ${stay === 1 ? "night" : "nights"} · ${formatDate(checkIn)} – ${formatDate(checkOut)}`
            : checkIn
              ? "Now select your check-out date"
              : "Select your check-in date"}
        </p>
        {checkIn && (
          <button
            type="button"
            onClick={() => onDates("", "")}
            className="text-xs font-medium text-stone-600 underline underline-offset-2 hover:text-stone-900"
          >
            Clear dates
          </button>
        )}
      </div>
      <DateRangeCalendar checkIn={checkIn} checkOut={checkOut} onChange={onDates} />
    </div>
  );

  if (inline) {
    return (
      <form onSubmit={submit} noValidate>
        <div className="grid gap-3 sm:grid-cols-[1fr_140px_auto] sm:items-end">
          <div>
            <span className={label}>Dates</span>
            {summary}
          </div>
          {guestsField}
          {searchButton}
        </div>
        {open && calendar}
        {error && <p className="mt-2 text-sm text-red-700" role="alert">{error}</p>}
      </form>
    );
  }

  return (
    <form onSubmit={submit} noValidate>
      {calendar}
      <div className="mt-5 grid gap-3 border-t border-stone-200 pt-5 sm:grid-cols-[1fr_160px_auto] sm:items-end">
        <div>
          <span className={label}>Your stay</span>
          <div className="pointer-events-none">{summary}</div>
        </div>
        {guestsField}
        {searchButton}
      </div>
      {error && <p className="mt-2 text-sm text-red-700" role="alert">{error}</p>}
    </form>
  );
}
