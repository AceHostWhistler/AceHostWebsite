import Image from "next/image";
import { BedDouble } from "lucide-react";
import type { WriteupSleepingRoom } from "./types";

type WriteupSleepingRoomsProps = {
  rooms: WriteupSleepingRoom[];
  label?: string;
};

/**
 * "Where you'll sleep": one card per room, photo on top, room name and beds
 * underneath. A swipeable row on phones, a grid from tablet up. The photos
 * are fixed images (no zoom, no hover).
 */
export default function WriteupSleepingRooms({
  rooms,
  label = "Bedrooms",
}: WriteupSleepingRoomsProps) {
  return (
    <ul
      className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 md:grid-cols-3 xl:grid-cols-4 [&::-webkit-scrollbar]:hidden"
      aria-label={label}
    >
      {rooms.map((room) => (
        <li key={room.name} className="w-[72%] shrink-0 snap-start sm:w-auto">
          <div className="relative aspect-[4/3] w-full overflow-hidden border border-stone-200 bg-[#f6f3ed]">
            {room.photo ? (
              <Image
                src={room.photo.url}
                alt={room.photo.alt}
                fill
                sizes="(min-width: 1280px) 18rem, (min-width: 768px) 30vw, (min-width: 640px) 45vw, 72vw"
                className="pointer-events-none select-none object-cover"
                draggable={false}
              />
            ) : (
              <div className="flex h-full items-center justify-center" aria-hidden>
                <BedDouble className="h-9 w-9 text-stone-400" strokeWidth={1.25} />
              </div>
            )}
          </div>
          <p className="mt-3 text-[14px] font-semibold tracking-tight text-black">
            {room.name}
          </p>
          {room.details ? (
            <p className="mt-0.5 text-[13px] leading-snug text-stone-600">
              {room.details}
            </p>
          ) : null}
        </li>
      ))}
    </ul>
  );
}
