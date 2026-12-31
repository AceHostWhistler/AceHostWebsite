import React from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import BlogRelatedArticles from "@/components/BlogRelatedArticles";
import BlogBreadcrumbs from "@/components/blog/BlogBreadcrumbs";
import BlogSeoHead from "@/components/blog/BlogSeoHead";
import {
  BlogBookNowPanel,
  BlogMobileStickyBookBar,
} from "@/components/blog/BlogBookNowCta";
import { AreaGuideSectionImage } from "@/components/blog/AreaGuide";
import type { FaqItem } from "@/lib/seo/schema";
import { allArticles } from "@/utils/blogArticles";

const H2_CLASS = "text-3xl font-bold text-gray-900 mt-12 mb-4 scroll-mt-28";

export function GuideH2({
  id,
  children,
}: {
  id: string;
  children: React.ReactNode;
}) {
  return (
    <h2 id={id} className={H2_CLASS}>
      {children}
    </h2>
  );
}

/** Plain comparison table. Scrolls sideways on phones; the first column is the row header. */
export function GuideTable({
  caption,
  headers,
  rows,
  minWidth = 640,
}: {
  caption: string;
  headers: readonly string[];
  rows: readonly (readonly React.ReactNode[])[];
  minWidth?: number;
}) {
  return (
    <figure className="not-prose my-6">
      <figcaption className="mb-2 text-sm text-gray-600">{caption}</figcaption>
      <div className="overflow-x-auto">
        <table
          className="w-full border-collapse text-left text-sm"
          style={{ minWidth }}
        >
          <thead>
            <tr className="border-b border-gray-300">
              {headers.map((header) => (
                <th
                  key={header}
                  scope="col"
                  className="py-2 pr-3 align-bottom font-semibold text-gray-900"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((cells, i) => (
              <tr key={i} className="border-b border-gray-200">
                {cells.map((cell, j) =>
                  j === 0 ? (
                    <th
                      key={j}
                      scope="row"
                      className="py-2.5 pr-3 align-top font-medium text-gray-900"
                    >
                      {cell}
                    </th>
                  ) : (
                    <td key={j} className="py-2.5 pr-3 align-top text-gray-700">
                      {cell}
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}

/** Page frame for guide posts: header, booking panel, hero, body, FAQ and related posts. */
export default function GuidePost({
  slug,
  title,
  intro,
  published,
  readTime,
  keywords,
  hero,
  faq,
  related,
  schemas,
  cta,
  children,
}: {
  slug: string;
  title: string;
  intro: string;
  published: string;
  readTime: string;
  keywords: string;
  hero: { src: string; alt: string; caption: string };
  faq: FaqItem[];
  related: readonly string[];
  schemas?: object[];
  cta: { headline: string; supporting: string };
  children: React.ReactNode;
}) {
  return (
    <>
      <BlogSeoHead keywords={keywords} faqItems={faq} extraSchemas={schemas} />
      <div className="min-h-screen bg-white overflow-x-hidden">
        <Navigation transparent={false} />
        <main className="pt-24 pb-28 md:pb-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-8">
              <BlogBreadcrumbs slug={slug} />
              <h1 className="text-3xl sm:text-4xl md:text-[2.75rem] font-bold text-gray-900 mb-3 leading-tight">
                {title}
              </h1>
              <div className="flex flex-wrap items-center text-sm text-gray-600 mb-4 gap-x-4">
                <span>Published: {published}</span>
                <span className="hidden sm:inline" aria-hidden>
                  |
                </span>
                <span>{readTime}</span>
              </div>
              <p className="text-lg sm:text-xl text-gray-800 leading-relaxed mb-5">
                {intro}
              </p>
              <BlogBookNowPanel
                id="book-now-hero"
                placement="hero"
                compact
                {...cta}
              />
              <AreaGuideSectionImage {...hero} priority />
            </div>

            <article className="prose prose-lg max-w-none">
              {children}

              <GuideH2 id="faqs">Common questions</GuideH2>
              {faq.map((item) => (
                <div key={item.question}>
                  <h3 className="text-xl font-semibold text-gray-900 mt-8 mb-2">
                    {item.question}
                  </h3>
                  <p>{item.answer}</p>
                </div>
              ))}

              <BlogBookNowPanel
                id="book-now-footer"
                placement="footer"
                emphasis
                {...cta}
              />
              <BlogRelatedArticles
                currentArticleLink={`/post/${slug}`}
                articles={allArticles.filter((a) => related.includes(a.link))}
                showBookingCtas={false}
              />
            </article>
          </div>
        </main>
        <Footer />
        <BlogMobileStickyBookBar heroSelector="#book-now-hero" />
      </div>
    </>
  );
}
