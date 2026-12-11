import type { ListingWriteupContent } from "@/components/listingWriteup/types";
import type { GuestyListingMedia } from "./media";
import { withoutVipConciergeCopy } from "@/data/listings/vipConcierge";

function sitePunctuation(text: string): string {
  return text
    .replace(/\u2018|\u2019/g, "'")
    .replace(/\u201C|\u201D/g, '"')
    .replace(/\u2014/g, ", ")
    .replace(/\u2013/g, "-")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/[ \t]{2,}/g, " ")
    .trim();
}

export function guestyParagraphs(text?: string): string[] {
  if (!text?.trim()) return [];
  return text
    .split(/\n\s*\n/)
    .map((paragraph) => sitePunctuation(paragraph.replace(/\s*\n\s*/g, " ")))
    .filter(Boolean);
}

function guestyCopyHaystack(guesty: GuestyListingMedia): string {
  const d = guesty.description;
  return [d?.summary, d?.notes, d?.interaction, d?.access, d?.space]
    .filter(Boolean)
    .join("\n");
}

export function guestyListsVipConcierge(guesty: GuestyListingMedia | null | undefined): boolean {
  if (!guesty?.description) return false;
  return /vip concierge/i.test(guestyCopyHaystack(guesty));
}

function stayItemInSource(item: string, source: string): boolean {
  const haystack = source.toLowerCase();
  const t = item.toLowerCase();
  if (/vip concierge/.test(t)) return /vip concierge/.test(haystack);
  if (/restaurant/.test(t)) return /restaurant reservation/.test(haystack);
  if (/ski lift pass|ski pass/.test(t)) {
    return /lift (pass|ticket)|ski pass|epic pass/.test(haystack);
  }
  if (/food and beverage|pre-arrival/.test(t)) {
    return /grocery|pre-stock|food and beverage/.test(haystack);
  }
  if (/butler/.test(t)) return /butler/.test(haystack);
  if (/housekeeping/.test(t)) return /housekeeping/.test(haystack);
  if (/helicopter|snowmobile/.test(t)) return /helicopter|snowmobil/.test(haystack);
  if (/airport/.test(t)) return /airport transfer/.test(haystack);
  if (/private chef/.test(t)) return /private chef/.test(haystack);
  if (/private driver/.test(t)) return /private driver/.test(haystack);
  if (/massage/.test(t)) return /massage/.test(haystack);
  if (/ski and snowboard|rental delivery/.test(t)) {
    return /ski (and|&) snowboard rental|ski rental|equipment rental/.test(haystack);
  }
  if (/childcare/.test(t)) return /childcare|child care/.test(haystack);
  if (/instructor/.test(t)) return /instructor/.test(haystack);
  const key = t.replace(/[^a-z0-9 ]/g, " ").trim().slice(0, 24);
  return key.length > 8 && haystack.includes(key);
}

/**
 * Listing description copy comes from Guesty. Canned VIP concierge, helicopter
 * and "included with stay" lists are dropped unless that home's Guesty listing
 * actually says so.
 */
export function writeupFromGuesty(
  content: ListingWriteupContent,
  guesty: GuestyListingMedia | null | undefined
): ListingWriteupContent {
  if (!guesty?.description) {
    return content;
  }

  const includedSource = [guesty.description.summary, guesty.description.notes]
    .filter(Boolean)
    .join("\n");
  const requestSource = guesty.description.notes ?? "";
  const included = (content.stay?.included ?? []).filter((item) =>
    stayItemInSource(item, includedSource)
  );
  const request = (content.stay?.request ?? []).filter((item) =>
    stayItemInSource(item, requestSource)
  );

  const access = guestyParagraphs(guesty.description.access);
  const notes = guestyParagraphs(guesty.description.notes);
  const hasOther = access.length || notes.length || content.other?.registration?.length;

  return {
    ...content,
    intro: {
      ...content.intro,
      highlights: guestyListsVipConcierge(guesty)
        ? content.intro.highlights
        : withoutVipConciergeCopy(content.intro.highlights),
    },
    stay:
      included.length || request.length
        ? {
            title: content.stay?.title || "Included with your stay",
            includedTitle: content.stay?.includedTitle || "Included",
            included,
            requestTitle: content.stay?.requestTitle || "Available on request",
            request,
            closing: content.stay?.closing,
          }
        : undefined,
    other: hasOther
      ? {
          title: content.other?.title || "Other things to note",
          guestAccess: access.length ? access : content.other?.guestAccess,
          notes: notes.length ? notes : withoutVipConciergeCopy(content.other?.notes ?? []),
          registration: content.other?.registration,
        }
      : content.other
        ? {
            ...content.other,
            notes: withoutVipConciergeCopy(content.other.notes ?? []),
          }
        : content.other,
  };
}
