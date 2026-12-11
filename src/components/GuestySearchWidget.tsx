import { CalendarDays } from "lucide-react";
import StaySearchForm from "@/components/booking/StaySearchForm";

type GuestySearchWidgetProps = {
  airbnbLinksPosition?: "above" | "below";
};

export default function GuestySearchWidget({
  airbnbLinksPosition = "below",
}: GuestySearchWidgetProps) {
  return (
    <aside
      className="w-full rounded-xl bg-white p-5 shadow-sm ring-1 ring-stone-200/80 sm:p-6"
      aria-label="Book with us"
    >
      <div className="mb-4 flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-stone-100 text-stone-800">
          <CalendarDays className="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <h3 className="text-lg font-semibold tracking-tight text-stone-900">
            Book with us
          </h3>
          <p className="mt-1 text-sm leading-relaxed text-stone-600">
            Search your dates to see which homes are available, with live
            prices, and book direct with AceHost.
          </p>
        </div>
      </div>

      <StaySearchForm />

      <p className="mt-3 text-xs leading-relaxed text-stone-500">
        Airbnb links are {airbnbLinksPosition} as an option as well.
      </p>
    </aside>
  );
}
