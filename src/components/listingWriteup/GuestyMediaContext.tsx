import { createContext, useContext } from "react";
import type { GuestyListingMedia } from "@/lib/guesty/media";

/**
 * Guesty photos and rooms of the listing being shown. Write-ups read it so
 * the bedroom layout always matches Guesty.
 */
const GuestyMediaContext = createContext<GuestyListingMedia | null>(null);

export const GuestyMediaProvider = GuestyMediaContext.Provider;

export function useGuestyMedia(): GuestyListingMedia | null {
  return useContext(GuestyMediaContext);
}
