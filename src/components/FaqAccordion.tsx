import React from "react";
import { Plus } from "lucide-react";
import type { FaqItem } from "@/lib/seo/schema";

type FaqAccordionProps = {
  items: FaqItem[];
  className?: string;
};

const FaqAccordion: React.FC<FaqAccordionProps> = ({
  items,
  className = "",
}) => (
  <div className={`divide-y divide-stone-200 border-y border-stone-200 ${className}`}>
    {items.map((item) => (
      <details key={item.question} className="group">
        <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-4 text-left sm:py-5 [&::-webkit-details-marker]:hidden">
          <h3 className="text-[15px] font-medium leading-snug tracking-tight text-stone-950 sm:text-base">
            {item.question}
          </h3>
          <Plus
            className="mt-0.5 h-4 w-4 shrink-0 text-stone-400 transition-transform duration-200 group-open:rotate-45"
            aria-hidden
          />
        </summary>
        <div className="max-w-2xl pb-5 text-[14.5px] leading-relaxed text-stone-600">
          {item.answer.split("\n\n").map((paragraph, index) => (
            <p key={`${item.question}-${index}`} className="mb-3 last:mb-0 whitespace-pre-line">
              {paragraph}
            </p>
          ))}
        </div>
      </details>
    ))}
  </div>
);

export default FaqAccordion;
