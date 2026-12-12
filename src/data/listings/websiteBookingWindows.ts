/**
 * Website-only stay windows on Guesty-backed calendars.
 * Holiday stays that never touch Guesty live in websiteDirectBookings.ts.
 */
export type WebsiteBookingWindow = {
  firstNight: string;
  lastNight: string;
  minNights: number;
};

export const WEBSITE_BOOKING_WINDOWS: Record<string, WebsiteBookingWindow> = {};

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
