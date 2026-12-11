import LazyInstagramEmbed from "@/components/LazyInstagramEmbed";
import WriteupSleepingRooms from "./WriteupSleepingRooms";
import { writeupHeadingClass, writeupLabelClass } from "./writeupStyles";
import type { ListingWriteupContent } from "./types";

type ListingWriteupCompactProps = {
  photos?: string[];
  content: ListingWriteupContent;
};

const cardClass = "border border-black bg-white p-3.5 sm:p-4";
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
        columns === 2
          ? "grid gap-x-6 gap-y-1.5 sm:grid-cols-2"
          : "space-y-1.5"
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

function SectionHeading({ title }: { title: string }) {
  return (
    <h2 className={`${writeupHeadingClass} mb-2.5 text-[1.35rem] sm:text-[1.55rem]`}>
      {title}
    </h2>
  );
}

function locationCards(content: ListingWriteupContent) {
  if (content.locationGroups?.length) {
    return content.locationGroups;
  }
  if (content.location) {
    return [
      {
        title: content.location.title,
        paragraphs: content.location.paragraphs,
      },
    ];
  }
  return [];
}

export default function ListingWriteupCompact({
  content,
}: ListingWriteupCompactProps) {
  const locationGroups = locationCards(content);

  return (
    <div id="details" className="scroll-mt-24 bg-white text-stone-900">
      <div className="mx-auto max-w-6xl space-y-5 px-4 py-6 sm:space-y-6 sm:px-6 sm:py-7">
        <section>
          <p className={`${writeupLabelClass} mb-2`}>Introduction</p>
          <Paragraphs
            paragraphs={content.intro.paragraphs}
            className="mb-3 max-w-3xl space-y-2 text-[14.5px] leading-[1.55] text-stone-700"
          />
          {content.intro.highlights.length ? (
            <ItemList items={content.intro.highlights} columns={2} />
          ) : null}
          {content.walkthrough ? (
            <div className="mt-4 max-w-xs">
              <p className={`${writeupLabelClass} mb-2`}>Walkthrough</p>
              <LazyInstagramEmbed
                reelId={content.walkthrough.reelId}
                title={content.walkthrough.title}
                loadStrategy="inView"
                className="w-full"
              />
            </div>
          ) : null}
        </section>

        {content.bedrooms ? (
          <section>
            <div className="mb-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h2 className={`${writeupHeadingClass} text-[1.35rem] sm:text-[1.55rem]`}>
                {content.bedrooms.title}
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
                <div key={floor.label} className={cardClass}>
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
                      <li
                        key={room.name}
                        className="border border-stone-200 bg-[#f6f3ed] px-3.5 py-3"
                      >
                        <p className="text-[13px] font-semibold tracking-tight text-black">
                          {room.name}
                        </p>
                        <p className="mt-2 text-[13px] leading-relaxed text-stone-600">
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

        {content.residence ? (
          <section className={cardClass}>
            <SectionHeading title={content.residence.title} />
            <Paragraphs
              paragraphs={content.residence.paragraphs}
              className="max-w-3xl space-y-2 text-[14.5px] leading-[1.55] text-stone-700"
            />
          </section>
        ) : null}

        {locationGroups.length === 1 ? (
          <section className={cardClass}>
            <SectionHeading title={locationGroups[0].title} />
            <Paragraphs paragraphs={locationGroups[0].paragraphs} />
          </section>
        ) : locationGroups.length > 1 ? (
          <section>
            <SectionHeading
              title={content.location?.title ?? "Location"}
            />
            <div className="grid items-start gap-2.5 md:grid-cols-3">
              {locationGroups.map((group) => (
                <div key={group.title} className={cardClass}>
                  <h3 className={`${writeupLabelClass} mb-2`}>{group.title}</h3>
                  <Paragraphs
                    paragraphs={group.paragraphs}
                    className="space-y-2 text-[13.5px] leading-[1.5] text-stone-700"
                  />
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {content.service || content.stay ? (
          <section className="grid gap-2.5 lg:grid-cols-2">
            {content.service ? (
              <div className={cardClass}>
                <SectionHeading title={content.service.title} />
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
              </div>
            ) : null}

            {content.stay ? (
              <div className={cardClass}>
                <SectionHeading title={content.stay.title} />
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <h3 className={`${writeupLabelClass} mb-2`}>
                      {content.stay.includedTitle}
                    </h3>
                    <ItemList items={content.stay.included} />
                  </div>
                  <div>
                    <h3 className={`${writeupLabelClass} mb-2`}>
                      {content.stay.requestTitle}
                    </h3>
                    <ItemList items={content.stay.request} />
                  </div>
                </div>
                {content.stay.closing ? (
                  <p className="mt-3 text-[12px] leading-snug text-stone-500">
                    {content.stay.closing}
                  </p>
                ) : null}
              </div>
            ) : null}
          </section>
        ) : null}

        {content.other ? (
          <section>
            <SectionHeading title={content.other.title} />
            <div className="grid items-start gap-2.5 lg:grid-cols-3">
              {content.other.guestAccess?.length ? (
                <div className={cardClass}>
                  <h3 className={`${writeupLabelClass} mb-2`}>Guest access</h3>
                  <Paragraphs
                    paragraphs={content.other.guestAccess}
                    className="space-y-2 text-[13.5px] leading-[1.5] text-stone-700"
                  />
                </div>
              ) : null}
              {content.other.notes?.length ? (
                <div className={`${cardClass} lg:col-span-2`}>
                  <h3 className={`${writeupLabelClass} mb-2`}>Notes</h3>
                  <Paragraphs
                    paragraphs={content.other.notes}
                    className="space-y-2 text-[13.5px] leading-[1.5] text-stone-700"
                  />
                </div>
              ) : null}
              {content.other.registration?.length ? (
                <div className={`${cardClass} lg:col-span-3`}>
                  <h3 className={`${writeupLabelClass} mb-2`}>
                    Registration details
                  </h3>
                  {content.other.registration.map((line) => (
                    <p
                      key={line}
                      className="text-[12.5px] leading-snug text-stone-600"
                    >
                      {line}
                    </p>
                  ))}
                </div>
              ) : null}
            </div>
          </section>
        ) : null}
      </div>
    </div>
  );
}
