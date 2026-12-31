import type { GetServerSideProps } from "next";
import { buildLlmsTxt } from "@/lib/seo/llmsTxt";

/** /llms.txt: a plain-text guide to AceHost for AI assistants, built from live site data. */
export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.setHeader(
    "Cache-Control",
    "public, s-maxage=86400, stale-while-revalidate=604800"
  );
  res.end(buildLlmsTxt());
  return { props: {} };
};

export default function LlmsTxt() {
  return null;
}
