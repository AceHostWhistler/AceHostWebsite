import { ListingWriteup } from "@/components/listingWriteup";
import writeup from "@/data/listings/writeups/greyhawk-2-bedroom-whistler-village";
import type { ListingDetailsProps } from "../types";

export default function Greyhawk2BedroomWhistlerVillageDetails({
  photos,
}: ListingDetailsProps) {
  return <ListingWriteup photos={photos} content={writeup} />;
}
