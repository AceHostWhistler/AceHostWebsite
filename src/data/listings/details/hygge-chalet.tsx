import { ListingWriteup } from "@/components/listingWriteup";
import writeup from "@/data/listings/writeups/hygge-chalet";
import type { ListingDetailsProps } from "../types";

export default function HyggeChaletDetails({ photos }: ListingDetailsProps) {
  return <ListingWriteup photos={photos} content={writeup} />;
}
