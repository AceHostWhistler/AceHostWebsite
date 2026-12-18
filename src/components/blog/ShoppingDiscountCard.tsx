import React, { useState } from "react";
import Image from "next/image";
import { track } from "@vercel/analytics";

export const SHOPPING_CARD_SRC = "/photos/discounts/whistler-10-percent-off-shopping-card.jpg";
export const SHOPPING_CARD_CODE = "7500020144";

/**
 * The 10% off shopping card (Can-Ski, Oakley, Salomon, The North Face,
 * Whistler Blackcomb Store, Showcase). Anyone can show it on their phone at
 * checkout, so it offers copy and save buttons.
 */
export default function ShoppingDiscountCard({ placement }: { placement: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(SHOPPING_CARD_CODE);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
    track("shopping_card", { action: "copy", placement });
  };

  return (
    <div className="not-prose my-6 max-w-xl">
      <div className="relative aspect-[720/412] overflow-hidden rounded-xl shadow-md">
        <Image
          src={SHOPPING_CARD_SRC}
          alt={`10% off shopping card for Can-Ski, Oakley, Salomon, The North Face, Whistler Blackcomb Store and Showcase, barcode ${SHOPPING_CARD_CODE}`}
          fill
          sizes="(max-width: 640px) 100vw, 576px"
          className="object-contain"
        />
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <span className="text-sm text-gray-700">
          Code: <strong className="font-mono text-base text-gray-900">{SHOPPING_CARD_CODE}</strong>
        </span>
        <button
          type="button"
          onClick={copy}
          className="inline-flex min-h-11 items-center rounded-lg bg-gray-900 px-4 text-sm font-semibold text-white hover:bg-gray-800"
        >
          {copied ? "Copied" : "Copy code"}
        </button>
        <a
          href={SHOPPING_CARD_SRC}
          download="whistler-10-percent-off-shopping-card.jpg"
          onClick={() => track("shopping_card", { action: "save", placement })}
          className="inline-flex min-h-11 items-center rounded-lg border border-gray-300 px-4 text-sm font-semibold text-gray-900 no-underline hover:bg-gray-50"
        >
          Save card to phone
        </a>
      </div>
    </div>
  );
}
