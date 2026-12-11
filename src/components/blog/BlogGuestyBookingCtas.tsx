import React from "react";
import GuestySearchWidget from "@/components/GuestySearchWidget";

const BLOG_WIDGET = {
  airbnbLinksPosition: "hidden" as const,
  title: "Check availability",
  description:
    "Search your dates for live prices on AceHost homes, then book direct.",
};

/** Full-width calendar before related articles */
export function BlogGuestyPreRelatedBanner() {
  return (
    <div className="relative left-1/2 w-screen -translate-x-1/2 border-t border-stone-200 bg-stone-50">
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 md:py-12 lg:px-8">
        <GuestySearchWidget {...BLOG_WIDGET} />
      </div>
    </div>
  );
}

/** Compact strip after related articles */
export function BlogGuestyPostRelatedBanner() {
  return (
    <div className="relative left-1/2 w-screen -translate-x-1/2 border-t border-stone-200 bg-white">
      <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 md:py-10 lg:px-8">
        <GuestySearchWidget {...BLOG_WIDGET} layout="inline" />
      </div>
    </div>
  );
}

/** Inline calendar for top or bottom of article body (prose-width) */
export function BlogGuestyInlineBanner({
  compact = false,
  placement = "bottom",
}: {
  compact?: boolean;
  placement?: "top" | "bottom";
}) {
  const spacing =
    placement === "top" ? "not-prose mb-8 mt-0" : "not-prose my-10";

  return (
    <div className={spacing}>
      <GuestySearchWidget
        {...BLOG_WIDGET}
        layout={compact ? "inline" : "stacked"}
      />
    </div>
  );
}
