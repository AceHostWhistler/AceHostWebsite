/** A listing description written out in another language (private offer pages). */
export type TranslatedSection = {
  title: string;
  paragraphs?: string[];
  highlights?: string[];
  lists?: { label?: string; items: string[] }[];
};

export type TranslatedListing = { sections: TranslatedSection[] };
