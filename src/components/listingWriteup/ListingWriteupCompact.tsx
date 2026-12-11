import { ChevronDown } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";
import LazyInstagramEmbed from "@/components/LazyInstagramEmbed";
import WriteupHomeLayout from "./WriteupHomeLayout";
import WriteupSleepingRooms from "./WriteupSleepingRooms";
import { writeupHeadingClass, writeupLabelClass } from "./writeupStyles";
import type { ListingWriteupContent } from "./types";

type ListingWriteupCompactProps = {
  photos?: string[];
  content: ListingWriteupContent;
};

/** Airbnb listing highlights are three rows. Prefer amenities over bed counts. */
const AIRBNB_HIGHLIGHT_COUNT = 3;
const HIGHLIGHT_COUNT =
  /sleeps?\b|\d[\d,.]*\s*(bed|bath|sq\.?\s*ft)|^\d+\s*(bedrooms?|beds?|baths?)\b/i;
const HIGHLIGHT_FEATURE =
  /ski|hot tub|pool|gondola|view|fireplace|sauna|butler|chef|patio|balcony|walk to|village/i;

function airbnbHighlights(items: string[]): string[] {
  if (items.length <= AIRBNB_HIGHLIGHT_COUNT) return items;
  const ranked = [...items].sort((a, b) => {
    const score = (item: string) => {
      if (HIGHLIGHT_COUNT.test(item.trim())) return 0;
      if (HIGHLIGHT_FEATURE.test(item)) return 2;
      return 1;
    };
    return score(b) - score(a);
  });
  return ranked.slice(0, AIRBNB_HIGHLIGHT_COUNT);
}

const tightProseClass = "space-y-2 text-[14.5px] leading-[1.55] text-stone-700";

function Paragraphs({
  paragraphs,
  className = tightProseClass,
}: {
  paragraphs: string[];
  className?: string;
}) {
  return (
    <div className={className}>
      {paragraphs.map((paragraph) => (
        <p key={paragraph.slice(0, 48)}>{paragraph}</p>
      ))}
    </div>
  );
}

function ItemList({
  items,
  columns = 1,
}: {
  items: string[];
  columns?: 1 | 2;
}) {
  return (
    <ul
      className={
        columns === 2 ? "grid gap-x-6 gap-y-1.5 sm:grid-cols-2" : "space-y-1.5"
      }
    >
      {items.map((item) => (
        <li
          key={item}
          className="flex items-start gap-2.5 text-[13.5px] font-medium leading-snug text-black"
        >
          <span
            className="mt-[0.4rem] h-1.5 w-1.5 shrink-0 bg-black"
            aria-hidden
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Collapsible({
  title,
  defaultOpen = false,
  children,
}: {
  title: string;
  defaultOpen?: boolean;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    if (ref.current && defaultOpen) ref.current.open = true;
  }, [defaultOpen]);
  return (
    <details ref={ref} className="group border-t border-stone-200 py-4">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 [&::-webkit-details-marker]:hidden">
        <h2 className={`${writeupHeadingClass} text-[1.35rem] sm:text-[1.55rem]`}>
          {title}
        </h2>
        <ChevronDown
          className="h-5 w-5 shrink-0 text-stone-500 transition-transform group-open:rotate-180"
          aria-hidden
        />
      </summary>
      <div className="mt-3">{children}</div>
    </details>
  );
}

function airbnbLocationTitle(title: string) {
  if (/ski/i.test(title)) return "Location and ski access";
  if (/village/i.test(title)) return "Location and village access";
  if (/location/i.test(title)) return "Location";
  return title;
}

function isGettingAroundParagraph(paragraph: string): boolean {
  const text = paragraph.trim();
  if (/^getting around\b/i.test(text)) return true;
  if (/^whistler village is approximately a 10-minute drive/i.test(text)) return true;
  const lower = text.toLowerCase();
  if (
    /\b(sits|located in|neighbourhood|overlooking|perched|sitting almost|village has everything|welcome to)\b/.test(
      lower
    )
  ) {
    return false;
  }
  const mentionsTransit =
    /\b(taxi|uber|lyft|ride app|bus stop|public (bus|transport)|vehicle rental|train from)\b/.test(
      lower
    );
  const minuteTrip =
    /\b\d+(\s*[-–]\s*|\s+to\s+)\d+\s*(minute|min)s?\s+(drive|walk|ride)|\b(\d+|five|ten|fifteen)\s*(minute|min)s?\s+(drive|walk|ride)\b/.test(
      lower
    );
  return mentionsTransit || (text.length < 420 && minuteTrip);
}

function withoutGettingAroundPrefix(paragraph: string): string {
  return paragraph.replace(/^getting around:\s*/i, "").trim();
}

function peelGettingAround(paragraphs: string[]): {
  location: string[];
  getting: string[];
} {
  const location: string[] = [];
  const getting: string[] = [];
  paragraphs.forEach((paragraph) => {
    if (isGettingAroundParagraph(paragraph)) getting.push(withoutGettingAroundPrefix(paragraph));
    else location.push(paragraph);
  });
  if (!location.length && getting.length) {
    return { location: [getting[0]], getting: getting.slice(1) };
  }
  return { location, getting };
}

function locationSections(content: ListingWriteupContent) {
  const groups = content.locationGroups ?? [];
  const gettingGroup = groups.find((g) => /^getting around$/i.test(g.title));
  const otherGroups = groups.filter((g) => g !== gettingGroup);
  const mergedLocation =
    otherGroups.length > 0
      ? otherGroups.flatMap((g) => g.paragraphs)
      : content.location?.paragraphs ?? [];
  const peeled = peelGettingAround(mergedLocation);
  const explicit = gettingGroup?.paragraphs ?? content.gettingAround?.paragraphs ?? [];
  return {
    locationTitle: airbnbLocationTitle(content.location?.title ?? "Location"),
    locationParagraphs: peeled.location,
    gettingAround: [...explicit.map(withoutGettingAroundPrefix), ...peeled.getting].filter(
      (paragraph, i, all) => all.findIndex((p) => p === paragraph) === i
    ),
  };
}

export default function ListingWriteupCompact({
  photos,
  content,
}: ListingWriteupCompactProps) {
  const highlights = airbnbHighlights(content.intro.highlights);
  const { locationTitle, locationParagraphs, gettingAround } = locationSections(content);
  const otherNotes = [
    ...(content.other?.guestAccess ?? []),
    ...(content.other?.notes ?? []),
  ];

  return (
    <div id="details" className="scroll-mt-24 bg-white text-stone-900">
      <div className="mx-auto max-w-6xl space-y-1 px-4 py-6 sm:px-6 sm:py-7">
        <section className="pb-4">
          <p className={`${writeupLabelClass} mb-2`}>Description</p>
          <Paragraphs
            paragraphs={content.intro.paragraphs}
            className="mb-3 max-w-3xl space-y-2 text-[14.5px] leading-[1.55] text-stone-700"
          />
          {highlights.length ? <ItemList items={highlights} /> : null}
          {content.walkthrough ? (
            <div className="mt-5 max-w-[18rem]">
              <p className={`${writeupLabelClass} mb-2`}>Walkthrough</p>
              <LazyInstagramEmbed
                reelId={content.walkthrough.reelId}
                title={content.walkthrough.title}
                loadStrategy="click"
                posterSrc={photos?.[0]}
                hostedSrc={content.walkthrough.hostedSrc}
                className="w-full"
              />
            </div>
          ) : null}
        </section>

        {content.bedrooms ? (
          <section className="border-t border-stone-200 py-4">
            <div className="mb-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h2 className={`${writeupHeadingClass} text-[1.35rem] sm:text-[1.55rem]`}>
                {content.bedrooms.sleeping?.length
                  ? "Where you'll sleep"
                  : content.bedrooms.title}
              </h2>
              {content.bedrooms.summary ? (
                <p className="text-[13px] leading-snug text-stone-500">
                  {content.bedrooms.summary}
                </p>
              ) : null}
            </div>
            {content.bedrooms.sleeping?.length ? (
              <WriteupSleepingRooms rooms={content.bedrooms.sleeping} />
            ) : null}
            <div className="space-y-3">
              {content.bedrooms.floors.map((floor) => (
                <div key={floor.label}>
                  <div className="mb-3 flex flex-wrap items-baseline gap-x-2">
                    {floor.hideLabel ? null : (
                      <h3 className={writeupLabelClass}>{floor.label}</h3>
                    )}
                    {floor.note ? (
                      <p className="text-[12px] leading-snug text-stone-500">
                        {floor.note}
                      </p>
                    ) : null}
                  </div>
                  <ul className="grid gap-2.5 sm:grid-cols-2">
                    {floor.bedrooms.map((room) => (
                      <li key={room.name} className="border-t border-stone-200 pt-3">
                        <p className="text-[13px] font-semibold tracking-tight text-black">
                          {room.name}
                        </p>
                        <p className="mt-1.5 text-[13px] leading-relaxed text-stone-600">
                          {room.details}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            {content.bedrooms.footnote ? (
              <p className="mt-4 text-[12px] leading-snug text-stone-500">
                {content.bedrooms.footnote}
              </p>
            ) : null}
          </section>
        ) : null}

        {content.bedrooms?.layout?.length ? (
          <section className="border-t border-stone-200 py-4">
            <h2 className={`${writeupHeadingClass} mb-4 text-[1.35rem] sm:text-[1.55rem]`}>
              Tour the home
            </h2>
            <WriteupHomeLayout rooms={content.bedrooms.layout} />
          </section>
        ) : null}

        {content.residence ? (
          <Collapsible title={content.residence.title} defaultOpen>
            <Paragraphs
              paragraphs={content.residence.paragraphs}
              className="max-w-3xl space-y-2 text-[14.5px] leading-[1.55] text-stone-700"
            />
          </Collapsible>
        ) : null}

        {locationParagraphs.length ? (
          <Collapsible title={locationTitle} defaultOpen>
            <Paragraphs paragraphs={locationParagraphs} />
          </Collapsible>
        ) : null}

        {gettingAround.length ? (
          <Collapsible title="Getting around">
            <Paragraphs paragraphs={gettingAround} />
          </Collapsible>
        ) : null}

        {content.service ? (
          <Collapsible title={content.service.title}>
            <div className="mb-2.5 space-y-1">
              {content.service.lead.map((line) => (
                <p
                  key={line}
                  className="text-[14.5px] font-medium leading-snug tracking-tight text-black"
                >
                  {line}
                </p>
              ))}
            </div>
            <Paragraphs paragraphs={content.service.body} />
          </Collapsible>
        ) : null}

        {content.stay ? (
          <Collapsible title={content.stay.title || "Included with your stay"}>
            <div
              className={
                content.stay.included.length && content.stay.request.length
                  ? "grid gap-6 sm:grid-cols-2"
                  : undefined
              }
            >
              {content.stay.included.length ? (
                <div>
                  <h3 className={`${writeupLabelClass} mb-2`}>
                    {content.stay.includedTitle}
                  </h3>
                  <ItemList items={content.stay.included} />
                </div>
              ) : null}
              {content.stay.request.length ? (
                <div>
                  <h3 className={`${writeupLabelClass} mb-2`}>
                    {content.stay.requestTitle}
                  </h3>
                  <ItemList items={content.stay.request} />
                </div>
              ) : null}
            </div>
            {content.stay.closing ? (
              <p className="mt-3 text-[12px] leading-snug text-stone-500">
                {content.stay.closing}
              </p>
            ) : null}
          </Collapsible>
        ) : null}

        {content.other ? (
          <Collapsible title="Other things to note">
            {otherNotes.length ? <Paragraphs paragraphs={otherNotes} /> : null}
            {content.other.registration?.length ? (
              <div className={otherNotes.length ? "mt-4" : undefined}>
                <h3 className={`${writeupLabelClass} mb-2`}>Registration details</h3>
                {content.other.registration.map((line) => (
                  <p key={line} className="text-[12.5px] leading-snug text-stone-600">
                    {line}
                  </p>
                ))}
              </div>
            ) : null}
          </Collapsible>
        ) : null}
      </div>
    </div>
  );
}
