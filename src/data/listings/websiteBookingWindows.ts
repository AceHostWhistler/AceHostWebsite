/**
 * Website-only stay windows. Guesty remains the price source for those
 * nights; dates outside the window are closed on the website calendar.
 */
export type WebsiteBookingWindow = {
  firstNight: string;
  lastNight: string;
  minNights: number;
};

export const WEBSITE_BOOKING_WINDOWS: Record<string, WebsiteBookingWindow> = {
  // The Nest: holiday window only, checkout by 2 Jan 2027.
  "69d7eddb5662030013a49fd8": {
    firstNight: "2026-12-17",
    lastNight: "2027-01-01",
    minNights: 5,
  },
  // Hygge Chalet: Dec 28 to Jan 7 checkout, 6-night minimum.
  "6b1d96205681900015036d61": {
    firstNight: "2026-12-28",
    lastNight: "2027-01-06",
    minNights: 6,
  },
};

function addDays(date: string, days: number): string {
  const d = new Date(`${date}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

export function lastOccupiedNight(checkOut: string): string {
  return addDays(checkOut, -1);
}

export function stayFitsWebsiteWindow(
  guestyId: string,
  checkIn: string,
  checkOut: string
): boolean {
  const window = WEBSITE_BOOKING_WINDOWS[guestyId];
  if (!window) return true;
  const lastNight = lastOccupiedNight(checkOut);
  if (lastNight < checkIn) return false;
  return checkIn >= window.firstNight && lastNight <= window.lastNight;
}

export function applyWebsiteBookingWindow<
  T extends { date: string; available: boolean; minNights: number },
>(guestyId: string, days: T[]): T[] {
  const window = WEBSITE_BOOKING_WINDOWS[guestyId];
  if (!window) return days;
  return days.map((day) => {
    if (day.date < window.firstNight || day.date > window.lastNight) {
      return { ...day, available: false };
    }
    return {
      ...day,
      minNights: Math.max(day.minNights, window.minNights),
    };
  });
}
