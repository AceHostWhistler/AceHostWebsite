import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { toISO, todayISO } from "./dates";

type Props = {
  checkIn: string;
  checkOut: string;
  /** Called with the new range; checkOut is "" while only check-in is picked. */
  onChange: (checkIn: string, checkOut: string) => void;
  /** How many months ahead guests can browse. */
  maxMonthsAhead?: number;
};

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

function monthStart(todayIso: string, offset: number): Date {
  const [y, m] = todayIso.split("-").map(Number);
  return new Date(y, m - 1 + offset, 1);
}

function monthOffsetOf(iso: string): number {
  if (!iso) return 0;
  const [y, m] = iso.split("-").map(Number);
  const now = new Date();
  return Math.max(0, (y - now.getFullYear()) * 12 + (m - 1 - now.getMonth()));
}

/**
 * Airbnb-style range picker: click a check-in day, then a check-out day.
 * Two months side by side on larger screens, one on phones.
 */
export default function DateRangeCalendar({ checkIn, checkOut, onChange, maxMonthsAhead = 24 }: Props) {
  const [offset, setOffset] = useState(() => monthOffsetOf(checkIn));
  const [hover, setHover] = useState("");
  // The visitor's own date, known only in the browser. The page HTML is built
  // on a server in UTC (and cached), so dates rendered there can be a day or
  // a month off and would not match on hydration. Until mounted, render the
  // empty frame at full height.
  const [today, setToday] = useState("");
  useEffect(() => setToday(todayISO()), []);

  const pick = (day: string) => {
    if (!checkIn || checkOut || day <= checkIn) {
      onChange(day, "");
    } else {
      onChange(checkIn, day);
    }
  };

  // While choosing check-out, preview the range up to the hovered day.
  const rangeEnd = checkOut || (checkIn && hover > checkIn ? hover : "");

  return (
    <div className="select-none">
      <div className="relative grid gap-6 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => setOffset((o) => Math.max(0, o - 1))}
          disabled={offset === 0}
          className="absolute left-0 top-0 flex h-8 w-8 items-center justify-center rounded-full text-stone-700 hover:bg-stone-100 disabled:opacity-30"
          aria-label="Previous month"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => setOffset((o) => Math.min(maxMonthsAhead - 1, o + 1))}
          disabled={offset >= maxMonthsAhead - 1}
          className="absolute right-0 top-0 flex h-8 w-8 items-center justify-center rounded-full text-stone-700 hover:bg-stone-100 disabled:opacity-30"
          aria-label="Next month"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
        {[0, 1].map((i) => (
          <div key={i} className={i === 1 ? "hidden sm:block" : ""}>
            {today ? (
              <Month
                start={monthStart(today, offset + i)}
                today={today}
                checkIn={checkIn}
                rangeEnd={rangeEnd}
                onPick={pick}
                onHover={setHover}
              />
            ) : (
              <MonthFrame />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/** Six week rows: every month takes the same height, loaded or not. */
const DAYS_GRID_CLASS = "grid min-h-[15rem] grid-cols-7 content-start";

function WeekdayHeader() {
  return (
    <div className="grid grid-cols-7 text-center text-[11px] font-medium text-stone-500">
      {WEEKDAYS.map((w) => (
        <div key={w} className="pb-2">{w}</div>
      ))}
    </div>
  );
}

/** Placeholder with a loaded month's exact layout, shown before hydration. */
function MonthFrame() {
  return (
    <div aria-hidden="true">
      <p className="mb-3 text-center text-sm font-semibold text-stone-900">{"\u00a0"}</p>
      <WeekdayHeader />
      <div className={DAYS_GRID_CLASS} />
    </div>
  );
}

function Month({
  start,
  today,
  checkIn,
  rangeEnd,
  onPick,
  onHover,
}: {
  start: Date;
  today: string;
  checkIn: string;
  rangeEnd: string;
  onPick: (day: string) => void;
  onHover: (day: string) => void;
}) {
  const cells = useMemo(() => {
    const first = start.getDay();
    const days = new Date(start.getFullYear(), start.getMonth() + 1, 0).getDate();
    const out: (string | null)[] = Array(first).fill(null);
    for (let d = 1; d <= days; d++) out.push(toISO(new Date(start.getFullYear(), start.getMonth(), d)));
    return out;
  }, [start]);

  return (
    <div>
      <p className="mb-3 text-center text-sm font-semibold text-stone-900">
        {start.toLocaleDateString("en-CA", { month: "long", year: "numeric" })}
      </p>
      <WeekdayHeader />
      <div className={DAYS_GRID_CLASS} onMouseLeave={() => onHover("")}>
        {cells.map((day, i) => {
          if (!day) return <div key={`e${i}`} />;
          const past = day < today;
          const isStart = day === checkIn;
          const isEnd = day === rangeEnd;
          const inRange = !!checkIn && !!rangeEnd && day > checkIn && day < rangeEnd;
          const edge = isStart || isEnd;
          return (
            <div
              key={day}
              className={`flex h-10 items-center justify-center ${
                inRange ? "bg-stone-100" : ""
              } ${isStart && rangeEnd ? "rounded-l-full bg-stone-100" : ""} ${
                isEnd && checkIn ? "rounded-r-full bg-stone-100" : ""
              }`}
            >
              <button
                type="button"
                disabled={past}
                onClick={() => onPick(day)}
                onMouseEnter={() => onHover(day)}
                aria-label={new Date(day + "T12:00:00").toLocaleDateString("en-CA", {
                  weekday: "long",
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
                aria-pressed={edge}
                className={`flex h-10 w-10 items-center justify-center rounded-full text-sm transition-colors ${
                  past
                    ? "cursor-not-allowed text-stone-300 line-through"
                    : edge
                      ? "bg-stone-900 font-semibold text-white"
                      : "text-stone-900 hover:ring-1 hover:ring-stone-900"
                }`}
              >
                {Number(day.slice(8))}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
