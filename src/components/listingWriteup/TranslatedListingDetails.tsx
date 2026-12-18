import type { TranslatedListing } from "@/data/listings/translations/types";
import { writeupLabelClass } from "./writeupStyles";

/** Plain description in another language, in place of the English write-up. */
export default function TranslatedListingDetails({ content }: { content: TranslatedListing }) {
  return (
    <div id="details" translate="no" className="notranslate scroll-mt-24 bg-white text-stone-900">
      <div className="mx-auto max-w-6xl space-y-12 px-4 pb-16 pt-6 sm:px-6 sm:pb-20">
        {content.sections.map((section, si) => (
          <section key={section.title} className={si > 0 ? "border-t border-stone-200 pt-10" : ""}>
            <h2 className={si === 0 ? `${writeupLabelClass} mb-3` : "mb-4 text-2xl font-semibold tracking-tight text-stone-900"}>
              {section.title}
            </h2>
            <div className="max-w-3xl space-y-4 text-[15px] leading-relaxed text-stone-700">
              {section.paragraphs?.map((p) => <p key={p}>{p}</p>)}
            </div>
            {section.highlights?.length ? (
              <ul className="mt-5 flex flex-wrap gap-2">
                {section.highlights.map((h) => (
                  <li key={h} className="rounded-full bg-stone-100 px-3 py-1 text-sm text-stone-800">
                    {h}
                  </li>
                ))}
              </ul>
            ) : null}
            {section.lists?.map((list, li) => (
              <div key={list.label ?? li} className="mt-5 max-w-3xl">
                {list.label ? <h3 className={`${writeupLabelClass} mb-2`}>{list.label}</h3> : null}
                <ul className="space-y-1.5 text-[15px] leading-relaxed text-stone-700">
                  {list.items.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span className="mt-[0.6rem] h-1.5 w-1.5 shrink-0 bg-stone-900" aria-hidden />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>
        ))}
      </div>
    </div>
  );
}
