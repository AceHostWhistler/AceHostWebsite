/** Prefill an Airbnb listing URL with the stay the guest already chose. */
export function airbnbStayUrl(
  link: string,
  checkIn?: string | null,
  checkOut?: string | null,
  guests?: number
): string {
  try {
    const u = new URL(link);
    if (checkIn) u.searchParams.set("check_in", checkIn);
    if (checkOut) u.searchParams.set("check_out", checkOut);
    if (guests && guests > 0) {
      u.searchParams.set("adults", String(guests));
      u.searchParams.set("guests", String(guests));
    }
    return u.toString();
  } catch {
    return link;
  }
}

export function isAirbnbLink(link?: string): link is string {
  if (!link) return false;
  try {
    const host = new URL(link).hostname;
    return host === "www.airbnb.com" || host === "www.airbnb.ca" || host === "airbnb.com" || host === "airbnb.ca";
  } catch {
    return false;
  }
}
