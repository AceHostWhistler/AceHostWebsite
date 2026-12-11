/** Relative Google-style dates: "2 weeks ago", then month year. */
export function formatReviewDate(
  publishedAt?: string,
  fallback?: string
): string {
  if (!publishedAt) return fallback ?? "";

  const then = new Date(publishedAt);
  if (Number.isNaN(then.getTime())) return fallback ?? "";

  const now = new Date();
  const days = Math.round((now.getTime() - then.getTime()) / 86_400_000);

  if (days < 1) return "Today";
  if (days === 1) return "1 day ago";
  if (days < 7) return `${days} days ago`;

  const weeks = Math.round(days / 7);
  if (weeks < 16) return `${weeks} week${weeks === 1 ? "" : "s"} ago`;

  const months = Math.round(days / 30.44);
  if (months < 12) return `${months} month${months === 1 ? "" : "s"} ago`;

  return then.toLocaleDateString("en-CA", { month: "short", year: "numeric" });
}
