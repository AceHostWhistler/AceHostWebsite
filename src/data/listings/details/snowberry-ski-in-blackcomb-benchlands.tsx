import { ListingWriteup } from "@/components/listingWriteup";
import writeup from "@/data/listings/writeups/snowberry-ski-in-blackcomb-benchlands";
import type { ListingDetailsProps } from "../types";

export default function SnowberrySkiInBlackcombBenchlandsDetails({
  photos,
}: ListingDetailsProps) {
  return <ListingWriteup photos={photos} content={writeup} />;
}
