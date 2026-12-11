import WriteupSleepingRooms from "./WriteupSleepingRooms";
import { writeupLabelClass } from "./writeupStyles";
import type { WriteupLayoutRoom } from "./types";

type WriteupHomeLayoutProps = {
  rooms: WriteupLayoutRoom[];
};

const GROUPS: { title: string; types: string[] }[] = [
  { title: "Living", types: ["SHARED_SPACE"] },
  { title: "Kitchen and dining", types: ["KITCHEN", "KITCHENETTE", "DINING_ROOM"] },
  { title: "Bathrooms", types: ["FULL_BATHROOM", "HALF_BATHROOM"] },
  {
    title: "Amenities",
    types: [
      "GYM",
      "SAUNA",
      "SPA",
      "HOT_TUB",
      "POOL",
      "GAME_ROOM",
      "MEDIA_ROOM",
      "MOVIE_THEATER",
      "OFFICE",
      "WORKSPACE",
    ],
  },
  { title: "Outdoors", types: ["PATIO", "BALCONY", "EXTERIOR", "GARDEN", "DECK", "BACKYARD"] },
  { title: "Other spaces", types: ["LAUNDRY_ROOM", "GARAGE", "MUDROOM", "HALLWAY"] },
];

function groupRooms(rooms: WriteupLayoutRoom[]) {
  const used = new Set<WriteupLayoutRoom>();
  const groups = GROUPS.map((group) => {
    const items = rooms.filter((room) => group.types.includes(room.type ?? ""));
    items.forEach((room) => used.add(room));
    return { title: group.title, rooms: items };
  }).filter((group) => group.rooms.length);
  const leftover = rooms.filter((room) => !used.has(room));
  if (leftover.length) {
    const other = groups.find((g) => g.title === "Other spaces");
    if (other) other.rooms.push(...leftover);
    else groups.push({ title: "Other spaces", rooms: leftover });
  }
  return groups;
}

/**
 * Guesty's full home layout, grouped like Airbnb's photo tour: living,
 * kitchen, baths, gym, outdoors. Bedrooms stay in "Where you'll sleep".
 */
export default function WriteupHomeLayout({ rooms }: WriteupHomeLayoutProps) {
  const groups = groupRooms(rooms.filter((room) => Boolean(room.photo)));
  if (!groups.length) return null;

  return (
    <div className="space-y-6">
      {groups.map((group) => (
        <div key={group.title}>
          {groups.length > 1 ? (
            <p className={`${writeupLabelClass} mb-3`}>{group.title}</p>
          ) : null}
          <WriteupSleepingRooms rooms={group.rooms} label={group.title} />
        </div>
      ))}
    </div>
  );
}
