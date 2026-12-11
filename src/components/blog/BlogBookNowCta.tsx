import React, { useEffect, useState } from "react";
import { track } from "@vercel/analytics";
import GuestySearchWidget from "@/components/GuestySearchWidget";

export type BookNowPlacement =
  | "hero"
  | "comparison"
  | "properties"
  | "footer"
  | "mobile_sticky";

function trackBookNow(placement: BookNowPlacement) {
  track("book_now", { placement });
}

const buttonBase =
  "inline-flex items-center justify-center rounded-lg font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2";

export function BlogBookNowButton({
  placement,
  variant = "onDark",
  className = "",
  targetSelector = "[data-stay-search='true']",
}: {
  placement: BookNowPlacement;
  variant?: "onDark" | "onLight";
  className?: string;
  targetSelector?: string;
}) {
  const colours =
    variant === "onDark"
      ? "bg-white text-gray-900 hover:bg-gray-100 focus-visible:ring-white focus-visible:ring-offset-gray-900"
      : "bg-gray-900 text-white hover:bg-gray-800 focus-visible:ring-gray-900 focus-visible:ring-offset-white";

  return (
    <button
      type="button"
      onClick={() => {
        trackBookNow(placement);
        document
          .querySelector(targetSelector)
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }}
      className={`${buttonBase} ${colours} w-full min-h-14 px-8 text-lg sm:min-h-[60px] md:min-h-16 md:min-w-[280px] md:w-auto md:text-[19px] ${className}`}
    >
      Check availability
    </button>
  );
}

export function BlogBookNowPanel({
  id,
  headline,
  supporting,
  emphasis = false,
  compact = false,
}: {
  id: string;
  placement: Exclude<BookNowPlacement, "mobile_sticky">;
  headline: string;
  supporting: string;
  emphasis?: boolean;
  compact?: boolean;
}) {
  const widget = (
    <GuestySearchWidget
      airbnbLinksPosition="hidden"
      layout={emphasis ? "stacked" : "inline"}
      title={headline}
      description={supporting}
    />
  );

  if (emphasis) {
    return (
      <section
        id={id}
        data-book-now-panel="true"
        className="not-prose relative left-1/2 my-14 w-screen -translate-x-1/2 border-y border-stone-200 bg-stone-50 md:my-16"
      >
        <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 md:py-12 lg:px-8">{widget}</div>
      </section>
    );
  }

  return (
    <section
      id={id}
      data-book-now-panel="true"
      className={`not-prose ${compact ? "mt-0 mb-6 md:mb-8" : "my-8 md:my-10"}`}
    >
      {widget}
    </section>
  );
}

export function BlogMobileStickyBookBar({
  heroSelector,
  panelSelector = "[data-book-now-panel='true']",
}: {
  heroSelector: string;
  panelSelector?: string;
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.querySelector(heroSelector);
    const footer = document.querySelector("footer");
    if (!hero) return undefined;

    const update = () => {
      if (window.matchMedia("(min-width: 768px)").matches) {
        setVisible(false);
        return;
      }

      const heroGone = hero.getBoundingClientRect().bottom < 0;
      const panelVisible = Array.from(
        document.querySelectorAll(panelSelector)
      ).some((panel) => {
        const rect = panel.getBoundingClientRect();
        return rect.top < window.innerHeight && rect.bottom > 0;
      });
      const footerVisible = footer
        ? footer.getBoundingClientRect().top < window.innerHeight
        : false;

      setVisible(heroGone && !panelVisible && !footerVisible);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [heroSelector, panelSelector]);

  if (!visible) return null;

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-stone-200 bg-white/95 backdrop-blur-sm md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="flex items-center gap-3 px-4 py-3">
        <p className="min-w-0 shrink text-sm font-medium leading-snug text-stone-900">
          Find your Whistler stay
        </p>
        <BlogBookNowButton
          placement="mobile_sticky"
          variant="onLight"
          targetSelector={heroSelector}
          className="min-h-14 min-w-0 w-auto flex-1 px-5 text-base md:min-h-14"
        />
      </div>
    </div>
  );
}
