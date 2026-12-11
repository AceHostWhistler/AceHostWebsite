import { CurrencyPicker } from "./booking/currency";
import { useEffect, useRef, useState } from "react";
import { CalendarDays, X } from "lucide-react";
import StaySearchForm from "@/components/booking/StaySearchForm";
import StaySearchResults, { type Stay } from "@/components/booking/StaySearchResults";

type GuestySearchWidgetProps = {
  airbnbLinksPosition?: "above" | "below";
};

export default function GuestySearchWidget({
  airbnbLinksPosition = "below",
}: GuestySearchWidgetProps) {
  const [stay, setStay] = useState<Stay | null>(null);
  const [formKey, setFormKey] = useState(0);
  const [searching, setSearching] = useState(false);
  const resultsRef = useRef<HTMLDivElement>(null);

  // Bring the results into view each time a search runs.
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
      className="w-full rounded-xl bg-white p-5 shadow-sm ring-1 ring-stone-200/80 sm:p-6"
      aria-label="Book with us"
    >
      <div className="mb-4 flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-stone-100 text-stone-800">
          <CalendarDays className="h-5 w-5" aria-hidden="true" />
        </div>
        <div className="text-left">
          <h3 className="text-lg font-semibold tracking-tight text-stone-900">
            Book with us
          </h3>
          <p className="mt-1 text-sm leading-relaxed text-stone-600">
            Search your dates to see which homes are available, with live
            prices, and book direct with AceHost.
          </p>
        </div>
      </div>

      <StaySearchForm
        key={formKey}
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

      <p className="mt-3 text-left text-xs leading-relaxed text-stone-500">
        Airbnb links are {airbnbLinksPosition} as an option as well.
      </p>
    </aside>
  );
}
