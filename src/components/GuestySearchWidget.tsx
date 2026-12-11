import { CurrencyPicker } from "./booking/currency";
import { useEffect, useRef, useState } from "react";
import { CalendarDays, X } from "lucide-react";
import StaySearchForm from "@/components/booking/StaySearchForm";
import StaySearchResults, { type Stay } from "@/components/booking/StaySearchResults";

type GuestySearchWidgetProps = {
  airbnbLinksPosition?: "above" | "below" | "hidden";
  /** "stacked" keeps the calendar open. "inline" is a compact dates bar. */
  layout?: "stacked" | "inline";
  title?: string;
  description?: string;
  className?: string;
  id?: string;
};

export default function GuestySearchWidget({
  airbnbLinksPosition = "below",
  layout = "stacked",
  title = "Book with us",
  description = "Search your dates to see which homes are available, with live prices, and book direct with AceHost.",
  className = "",
  id,
}: GuestySearchWidgetProps) {
  const [stay, setStay] = useState<Stay | null>(null);
  const [formKey, setFormKey] = useState(0);
  const [searching, setSearching] = useState(false);
  const resultsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (stay) resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [stay]);

  const clear = () => {
    setStay(null);
    setSearching(false);
    setFormKey((k) => k + 1);
  };

  return (
    <aside
      id={id}
      data-stay-search="true"
      className={`w-full rounded-xl bg-white p-5 shadow-sm ring-1 ring-stone-200/80 sm:p-6 ${className}`}
      aria-label={title}
    >
      <div className="mb-4 flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-stone-100 text-stone-800">
          <CalendarDays className="h-5 w-5" aria-hidden="true" />
        </div>
        <div className="text-left">
          <h3 className="text-lg font-semibold tracking-tight text-stone-900">{title}</h3>
          {description ? (
            <p className="mt-1 text-sm leading-relaxed text-stone-600">{description}</p>
          ) : null}
        </div>
      </div>

      <StaySearchForm
        key={formKey}
        layout={layout}
        searching={searching}
        onSearch={(s) => {
          setSearching(true);
          setStay({ ...s });
        }}
      />

      {stay && (
        <div ref={resultsRef} className="mt-6 scroll-mt-28 border-t border-stone-200 pt-6">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h3 className="text-left text-lg font-semibold tracking-tight text-stone-900">
              Available for your dates
            </h3>
            <CurrencyPicker className="ml-auto mr-3" />
            <button
              type="button"
              onClick={clear}
              className="flex items-center gap-1 text-sm font-medium text-stone-600 underline underline-offset-2 hover:text-stone-900"
            >
              <X className="h-4 w-4" aria-hidden="true" /> Clear
            </button>
          </div>
          <StaySearchResults
            key={`${stay.checkIn}-${stay.checkOut}-${stay.guests}`}
            {...stay}
            onSettled={() => setSearching(false)}
          />
        </div>
      )}

      {airbnbLinksPosition !== "hidden" && (
        <p className="mt-3 text-left text-xs leading-relaxed text-stone-500">
          Airbnb links are {airbnbLinksPosition} as an option as well.
        </p>
      )}
    </aside>
  );
}
