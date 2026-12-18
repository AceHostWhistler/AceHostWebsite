import type { BookingLang } from "@/components/booking/bookingText";
import type { TranslatedListing } from "./types";
import { timberVueTranslations } from "./timbervue";

/** Hand-translated descriptions, by listing slug. Only homes with private offers. */
const BY_SLUG: Record<string, Partial<Record<BookingLang, TranslatedListing>>> = {
  "timbervue-luxury-ski-in-ski-out-kadenwood": timberVueTranslations,
};

export function listingTranslation(slug: string, lang: BookingLang): TranslatedListing | null {
  if (lang === "en") return null;
  return BY_SLUG[slug]?.[lang] ?? null;
}
