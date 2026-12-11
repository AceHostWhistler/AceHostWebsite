import { isHiddenFromBlogs } from "./hiddenFromBlogs";

export type Whistler28Property = {
  number: number;
  name: string;
  description: string;
  footnote?: string;
  image: string;
  listingHref: string;
  bookUrl?: string;
  contactOnly?: boolean;
};

export const kadenwoodProperties: Whistler28Property[] = [
  {
    number: 1,
    name: "Two Cedars - Ski in-Ski out, Kadenwood Estate",
    description:
      "A seven-bedroom showpiece with true ski-in/ski-out access, indoor and outdoor hot tubs, a theatre, gym, infrared sauna, and daily winter butler service.",
    image: "https://assets.guesty.com/image/upload/w_1600,q_auto/v1780584893/production/69c579abb700542380959599/evvycvrtnnm9vp9ulrnh.jpg",
    listingHref: "/listings/two-cedars-kadenwood",
    bookUrl:
      "https://www.airbnb.ca/rooms/666613336620375768?guests=1&adults=1&s=67&unique_share_id=0d8a1725-cb02-487a-a033-7cc2940692e4",
  },
  {
    number: 2,
    name: "Chalet La Forja - Ski in Ski out Kadenwood Estate",
    description:
      "A nine-bedroom Kadenwood estate with a heated pool, hot tub, sauna, gym, ski access, housekeeping every other day, and daily winter butler service.",
    image: "https://assets.guesty.com/image/upload/w_1600,q_auto/v1790535475/production/69c579abb700542380959599/la8vtczwgdtidb0ukavx.jpg",
    listingHref: "/listings/chalet-la-forja-kadenwood",
    bookUrl:
      "https://www.airbnb.ca/rooms/52655503?guests=1&adults=1&s=67&unique_share_id=f1bb5c2c-51f9-4a82-9aa4-670fb8caa71d",
  },
  {
    number: 3,
    name: "The Mountaintop | Kadenwood Ski In Ski Out | Views",
    description:
      "A 7,500 sq. ft. ski-in/ski-out Kadenwood estate for groups of 16 or more, with panoramic views, a chef's kitchen, hot tub, extra-large outdoor sauna, steam room and private gondola access.",
    image: "https://assets.guesty.com/image/upload/w_1600,q_auto/v1790728085/production/69c579abb700542380959599/egvokpumezccn3gehaok.jpg",
    listingHref: "/listings/luxury-ski-in-ski-out-7-bedroom-kadenwood",
    bookUrl:
      "https://www.airbnb.ca/rooms/1599369454342102375?guests=1&adults=1&s=67&unique_share_id=07a4f082-1dec-4a06-bf97-05638b3b71ef",
  },
  {
    number: 4,
    name: "Panoramic Estate | Kadenwood | Ski In Ski Out",
    description:
      "A Whistler-style luxury log chalet in Kadenwood with 8 bedrooms, soaring timber ceilings, a private elevator, hot tub, sauna, media room and ski-in/ski-out access.",
    image: "https://assets.guesty.com/image/upload/w_1600,q_auto/listing_images_s3/production/property-photos/37fadf85563081c39a4172dd09e336866ad099d55892d1cd/69d7ee02b6251600131cc3cc/fd5cb387-6d76-47-m1S6P",
    listingHref: "/listings/panoramic-estate-kadenwood",
    bookUrl:
      "https://www.airbnb.ca/rooms/1104637821836596397?guests=1&adults=1&s=67&unique_share_id=67164555-993c-40dc-b188-23ffe0755654",
  },
  {
    number: 5,
    name: "Slope Side Chalet | Ski-In/Out | Hot Tub | Views",
    description:
      "A warm seven-bedroom Kadenwood chalet with direct ski access, a private hot tub, steam shower, gym, and classic luxury mountain-home atmosphere.",
    image: "https://assets.guesty.com/image/upload/w_1600,q_auto/listing_images_s3/production/property-photos/37fadf85563081c39a4172dd09e336866ad099d55892d1cd/69d7ede6cfcd4e0014958e94/e42c1f81-64f3-4c-hP3vy",
    listingHref: "/listings/slopeside-villa-kadenwood",
    bookUrl:
      "https://www.airbnb.ca/rooms/826226399590812184?guests=1&adults=1&s=67&unique_share_id=aab7fbd3-669a-461d-b913-c15cf257b4c0",
  },
  {
    number: 6,
    name: "TimberVue - Luxury Ski in Ski out - Kadenwood",
    description:
      "A private 8-bedroom Kadenwood estate with ski-in/ski-out access, a private hot tub, Kadenwood gondola access, multiple lounges, ping pong, outdoor dining, and a brand-new custom wood dining table that seats up to 14, with extra seating at the bar top.",
    image: "https://assets.guesty.com/image/upload/w_1600,q_auto/v1790533902/production/69c579abb700542380959599/l6p5hmnhndqiltfl64jn.jpg",
    listingHref: "/listings/timbervue-luxury-ski-in-ski-out-kadenwood",
    bookUrl:
      "https://www.airbnb.ca/rooms/1684937418405220715?guests=1&adults=1&s=67&unique_share_id=07a60c93-180c-4b37-be0a-dd512adb2808",
  },
];

export const largeHomeProperties: Whistler28Property[] = [
  {
    number: 7,
    name: "Heron Views | Whistler Village",
    description:
      "A spacious five-bedroom home with huge decks, mountain views, a private hot tub, and quick access to Whistler Village.",
    image: "https://assets.guesty.com/image/upload/w_1600,q_auto/v1790556274/production/69c579abb700542380959599/m1bziawjt1pow4dpvnjw.jpg",
    listingHref: "/listings/heron-views-whistler-village",
    bookUrl:
      "https://www.airbnb.ca/rooms/1168163637007998550?guests=1&adults=1&s=67&unique_share_id=8227e964-920d-4bc0-8073-13043963151f",
  },
  {
    number: 8,
    name: "Falcon | Whistler Village Chalet | Hot tub + Sauna",
    description:
      "A spacious 7-bedroom Blueberry Hill chalet with a dining table seating 14, mountain views, central A/C, a private hot tub, outdoor sauna and a Route 6 bus stop steps from the door.",
    image: "https://assets.guesty.com/image/upload/w_1600,q_auto/v1794973249/production/69c579abb700542380959599/vm0jmnf0lmtr6fmokg2t.jpg",
    listingHref: "/listings/falcon-blueberry-drive",
    bookUrl:
      "https://www.airbnb.ca/rooms/18060329?preview_for_ml=true&source_impression_id=p3_1684112119_tL0LL7QnYLFGOCBI",
  },
  {
    number: 9,
    name: "Luxury 6-Bedroom | Whistler Village | Blueberry",
    description:
      "A renovated six-bedroom Blueberry Hill retreat sleeping 12, with new RH bathroom vanities and glass (completed November 22, 2026), forest views, summer A/C, free EV charging, and a 3 to 4 minute drive to the Village.",
    image:
      "https://assets.guesty.com/f/A1SU01M8FTG7KNX6YX7J8DQB0NQJDN/v1",
    listingHref: "/listings/luxury-6-bedroom-whistler-village-blueberry",
    bookUrl:
      "https://www.airbnb.ca/rooms/1551638001847968788?guests=1&adults=1&s=67&unique_share_id=ff68258e-d89f-4493-8e79-fd85820e6872",
  },
  {
    number: 10,
    name: "Rare 3-Bedroom | Whistler Village | Walk to Hill",
    description:
      "A hard-to-find three-bedroom Village home with a private hot tub, two guaranteed parking stalls, two king beds, a queen in bedroom 2, and a queen sofa bed.",
    image: "https://assets.guesty.com/image/upload/w_1600,q_auto/v1794611625/production/69c579abb700542380959599/y6t8hqr947glxnw04c5h.jpg",
    listingHref: "/listings/rare-3-bedroom-whistler-village-walk-to-hill",
    bookUrl:
      "https://www.airbnb.ca/rooms/1565322561889624431?guests=1&adults=1&s=67&unique_share_id=bcb85131-d1b0-4d39-9975-7580fd94a5d9",
  },
  {
    number: 11,
    name: "Raven Nest | Ski-In Ski-Out | Hot Tub | Views",
    description:
      "A renovated Whistler chalet with 3 king bedrooms, an additional king-bed den, ski-in/ski-out access via a short walk, a private upper-deck hot tub, sauna, gas fireplace and Sonos sound. Whistler Village is close by for dining, shopping and après.",
    image: "https://assets.guesty.com/image/upload/w_1600,q_auto/listing_images_s3/production/property-photos/37fadf85563081c39a4172dd09e336866ad099d55892d1cd/6abfdec56dadb30011145d50/72b33b0a-9dfc-43-iq5Dm",
    listingHref: "/listings/ravens-nest-ski-in-ski-out-views",
    bookUrl:
      "https://www.airbnb.ca/rooms/1300258964918876012?guests=1&adults=1&s=67&unique_share_id=d7c3a27e-f05e-498b-a7dd-da59b54af9bf",
  },
  {
    number: 12,
    name: "Snowpine | Walk to Ski | 3 BDR | Private Hot Tub",
    description:
      "A three-bedroom Creekside home with private hot tub, fireplace, BBQ and fire pit, three ensuite bedrooms, garage with Tesla charging, and a 5-minute walk to the Creekside Gondola.",
    footnote: "This home is offered for longer stays. Contact AceHost for availability.",
    image: "/photos/properties/Snowpine 3-bed Saul/02-2040 Karen Cres-02.jpg",
    listingHref: "/listings/snow-pine",
    bookUrl:
      "https://www.airbnb.ca/rooms/744832560480313027?guests=1&adults=1&s=67&unique_share_id=50412c76-d839-4753-bf56-19310f38a4ef",
  },
  {
    number: 13,
    name: "Wedge Mountain Lodge & Spa",
    description:
      "A ten-bedroom private lodge for up to 26 guests, with a spa, pool, sauna, gym, theatre, event spaces, and room for major celebrations.",
    footnote: "Contact AceHost for private availability and event pricing.",
    image:
      "/photos/properties/Wedge Mountain Lodge Spa/Wedge Mountain Lodge & Spa - Exterior 1.jpg",
    listingHref: "/listings/wedge-mountain-lodge-spa",
    contactOnly: true,
  },
];

export const townhomeProperties: Whistler28Property[] = [
  {
    number: 14,
    name: "Pinnacle Ridge 23 | Ski-In/Out | Hot Tub | Village",
    description:
      "A renovated 6-bedroom mountain home sitting slopeside on Blackcomb's main ski run, with ski access about a 2-minute walk from the door, a private outdoor hot tub, and both Upper Village and Whistler Village walking distance. Sleeps 14.",
    image:
      "https://assets.guesty.com/image/upload/w_1600,q_auto/v1792197239/production/69c579abb700542380959599/zecifomcygkc4cfnxtcn.jpg",
    listingHref: "/listings/pinnacle-ridge-23",
    bookUrl:
      "https://www.airbnb.ca/rooms/1786522789927072620?guests=1&adults=1&s=67&unique_share_id=1ad241f6-75d1-46d5-9f48-9edb942d47f4",
  },
  {
    number: 15,
    name: "The Aspens | On-Hill Ski-In/Out | Hot Tubs | 2 BDR",
    description:
      "Ground-floor ski-in/ski-out at The Aspens, the closest unit to the pool, three hot tubs, and Blackcomb slopes. Sleeps 6 guests, including a living-room pullout sofa bed.",
    image: "https://assets.guesty.com/image/upload/w_1600,q_auto/v1791925752/production/69c579abb700542380959599/s3ofmmwodtb6oyilhlx5.jpg",
    listingHref: "/listings/whispering-pines-ski-in-ski-out",
    bookUrl:
      "https://www.airbnb.com/rooms/1072474554447345991?guests=1&adults=1&s=67&unique_share_id=e556b35c-05b5-40b6-91e1-5304ffafc23b",
  },
  {
    number: 16,
    name: "Ski-In Ski-Out Penthouse | Pool - Hot Tub - Views",
    description:
      "A renovated luxury ski-in/ski-out penthouse at Woodrun Lodge on Blackcomb, with vaulted timber ceilings, mountain views, a gas fireplace, Sonos throughout, cable TV, high-speed Wi-Fi, and a year-round pool, hot tub, gym and sauna. Sleeps 7.",
    image: "https://assets.guesty.com/image/upload/w_1600,q_auto/v1791749749/production/69c579abb700542380959599/m4eragljthh6yj66otmm.jpg",
    listingHref: "/listings/woodrun-2-bed",
    bookUrl:
      "https://www.airbnb.ca/rooms/1793052831212188813?guests=1&adults=1&s=67&unique_share_id=4f348638-18e8-466a-8f34-a14692786d25",
  },
  {
    number: 17,
    name: "Marquise 2 Bed | Ski-In/Ski-Out | Whistler Village",
    description:
      "Main-floor Marquise condo with Puffy Royal King bed, in-unit washer and dryer, free parking, pool, hot tub, gym, and ski storage on Blackcomb.",
    image: "https://assets.guesty.com/image/upload/w_1600,q_auto/v1791832163/production/69c579abb700542380959599/yvzpkwotsjvzxmvcblzu.jpg",
    listingHref: "/listings/marquise-2-bed-ski-in-ski-out",
    bookUrl:
      "https://www.airbnb.ca/rooms/1370367404602078616?guests=1&adults=1&s=67&unique_share_id=eb381b39-e67d-44ea-9d7c-2de2e1b5fa20",
  },
  {
    number: 18,
    name: "The Nest | Ski in-Ski out",
    description:
      "A five-bedroom ski-in, ski-out home for extended stays, with a private hot tub and a strong group layout.",
    image: "https://assets.guesty.com/image/upload/w_1600,q_auto/listing_images_s3/production/property-photos/37fadf85563081c39a4172dd09e336866ad099d55892d1cd/69d7eddb5662030013a49fd8/46d7502c-ffed-46-RghO-",
    listingHref: "/listings/the-nest-ski-in-ski-out",
    bookUrl:
      "https://www.airbnb.ca/rooms/763259660349118016?guests=1&adults=1&s=67&unique_share_id=b5240c14-ecb8-4f5a-9c3c-f3861874c7e0",
  },
  {
    number: 19,
    name: "Le Chamois | Ski-In/Out | 2 Bed | Blackcomb",
    description:
      "Upper Village ski base with a 2-minute walk to the Blackcomb Gondola, king suite, Murphy bedroom, free parking, pool, hot tub and gym.",
    image: "https://assets.guesty.com/image/upload/w_1600,q_auto/listing_images_s3/production/property-photos/37fadf85563081c39a4172dd09e336866ad099d55892d1cd/69d7edf41d961d0014d821ba/5f9647e8-dce0-4b-0lXW4",
    listingHref: "/listings/ski-in-ski-out-walk-to-lifts-2-bed",
    bookUrl:
      "https://www.airbnb.ca/rooms/1015303987589924725?guests=1&adults=1&s=67&unique_share_id=1d282b7d-e5fc-4539-b272-d5d4809bf789",
  },
  {
    number: 20,
    name: "Tyndall - Luxury 2 bedroom, Main Whistler Village",
    description:
      "Freshly renovated Tyndall Stone Lodge retreat overlooking Olympic Plaza, with a king bed in the master, queen bottom bunk and single top bunk in bedroom 2, A/C, in-suite laundry, pool, hot tub, and guaranteed parking.",
    image:
      "https://assets.guesty.com/image/upload/w_1600,q_auto/listing_images_s3/production/property-photos/37fadf85563081c39a4172dd09e336866ad099d55892d1cd/69d7edc6b6251600131cbaa6/846b5e3f-a04b-4d-TbM-C",
    listingHref: "/listings/whistler-village-views-luxury-2-5-bedroom",
    bookUrl:
      "https://www.airbnb.ca/rooms/50025973?guests=1&adults=1&s=67&unique_share_id=04ceb090-1b8e-4e32-972f-d616b380a0a8",
  },
  {
    number: 21,
    name: "Luxe 5-BED Scandinave Retreat | Walk to Slopes",
    description:
      "A stylish Creekside retreat with three bedrooms, five beds, a private hot tub, and easy access to the slopes.",
    image: "/high-quality/scandinave-fixed/scandinave-26.jpg",
    listingHref: "/listings/luxe-5-bed-scandinave-retreat",
    bookUrl:
      "https://www.airbnb.ca/rooms/1313847204355627326?guests=1&adults=1&s=67&unique_share_id=507dffd6-1f84-49a3-99eb-d10f493a65a6",
  },
  {
    number: 22,
    name: "Whistler Village Penthouse 4-Bed - Ski in Ski out",
    description:
      "A 2-level Hearthstone Lodge penthouse with four beds, a private balcony hot tub, wood-burning fireplace, and steps-from-gondola access in Whistler Village.",
    image:
      "https://assets.guesty.com/image/upload/w_1600,q_auto/v1795033212/production/69c579abb700542380959599/g4vnnaxra0sz3zgmgbkn.jpg",
    listingHref: "/listings/whistler-village-penthouse",
    bookUrl:
      "https://www.airbnb.ca/rooms/1471251206220643818?guests=1&adults=1&s=67&unique_share_id=0ec28644-49fa-4b63-9276-7e5f5c6a1153",
  },
  {
    number: 23,
    name: "Cozy Lakefront Whistler Condo | Mountain View",
    description:
      "A top-floor 2-bedroom Nicklaus North condo on Green Lake, with a 200 sq. ft. patio, fireplace, Table Nineteen downstairs, free underground parking, and a 5 to 7-minute drive to Whistler Village.",
    image: "https://assets.guesty.com/image/upload/w_1600,q_auto/listing_images_s3/production/property-photos/37fadf85563081c39a4172dd09e336866ad099d55892d1cd/69d7ecea5213a20013c3a66e/3c596057-001e-42-bFJtF",
    listingHref: "/listings/cozy-lakefront-whistler-condo-mountain-view",
    bookUrl:
      "https://www.airbnb.ca/rooms/1305524887656641858?guests=1&adults=1&s=67&unique_share_id=23663c37-e33a-445b-a53c-6f927f30d084",
  },
  {
    number: 24,
    name: "Whistler Village - Private Hot Tub - Walk to Hill",
    description:
      "A spacious three-bedroom Valhalla townhome in Village North with a private balcony hot tub, three bathrooms, underground parking, and a walk to the Village Stroll and lifts.",
    image: "https://assets.guesty.com/image/upload/w_1600,q_auto/v1791777993/production/69c579abb700542380959599/p6vpsnsrvy6adnhh3olz.jpg",
    listingHref: "/listings/valhalla-unit-33-village",
    bookUrl:
      "https://www.airbnb.ca/rooms/1693450379764005787?guests=1&adults=1&s=67&unique_share_id=bd20bf84-b138-4958-9dc8-9128130a2028",
  },
  {
    number: 25,
    name: "Marquise Penthouse | Ski-In Ski-Out | Views",
    description:
      "Marquise 507 is a 1,100 sq. ft. penthouse on Blackcomb with ski-in/ski-out access just across the street, Fairmont views, free underground parking, a glass-domed hot tub, pool, sauna and gym.",
    image: "https://assets.guesty.com/image/upload/w_1600,q_auto/v1792106168/production/69c579abb700542380959599/yeg8qzdhz0g3wgtjbi17.jpg",
    listingHref: "/listings/luxury-3-bed-stunning-views",
    bookUrl:
      "https://www.airbnb.ca/rooms/1461637483646115205?guests=1&adults=1&s=67&unique_share_id=9b6640b9-138d-4627-bea4-cb2155e32c72",
  },
  {
    number: 26,
    name: "Bluffs | Luxury 2 Bed Ski in Ski out | Views",
    description:
      "A two-bedroom Taluswood retreat on the Dave Murray Downhill, with a short walk to the ski access bridge, mountain views, a shared complex hot tub, ski-boot dryer, parking and gear storage.",
    image: "https://assets.guesty.com/image/upload/w_1600,q_auto/v1792856185/production/69c579abb700542380959599/sjxevojk3uaiikfdskos.jpg",
    listingHref: "/listings/bluffs-unit-4-taluswood",
    bookUrl:
      "https://www.airbnb.com/rooms/1693549013411163327?guests=1&adults=1&s=67&unique_share_id=759d2f0b-5f96-4039-b45f-18a842fc59f7",
  },
  {
    number: 27,
    name: "Bluffs #8 - Luxury 3 Bed - Ski in Ski out - Views!",
    description:
      "A 3-bedroom Taluswood retreat on the Dave Murray Downhill with a King suite, bunk room, shared hot tub and elevated views over Whistler. Just a 2 to 3-minute walk to ski access, then a quick ski to the Creekside Gondola. Sleeps up to 10 guests.",
    image: "https://assets.guesty.com/image/upload/w_1600,q_auto/v1788565388/production/69c579abb700542380959599/lxyxtvbida92wonpyguq.jpg",
    listingHref: "/listings/bluffs-unit-8-taluswood",
    bookUrl:
      "https://www.airbnb.ca/rooms/1747927495845801389?guests=1&adults=1&s=67&unique_share_id=99456c1e-0b4a-4b30-933f-0c8270cc0adb",
  },
  {
    number: 28,
    name: "Whistler Village Penthouse - 3 BDR - Walk to Ski",
    description:
      "Tyndall Lodge penthouse in the heart of Whistler Village with loft bunks, 5 beds, pool and hot tub access, and free parking.",
    image: "https://assets.guesty.com/image/upload/w_1600,q_auto/listing_images_s3/production/property-photos/37fadf85563081c39a4172dd09e336866ad099d55892d1cd/69d7ee615213a20013c3f31d/c6fd319c-158c-47-bc3Tj",
    listingHref: "/listings/whistler-village-penthouse-3-bdr-walk-to-ski",
    bookUrl:
      "https://www.airbnb.ca/rooms/1595039212030139605?guests=1&adults=1&s=67&unique_share_id=dc75c08b-e1ae-46ae-8b17-0587b742fa45",
  },
  {
    number: 29,
    name: "Symphony - Walk to village & slopes - Luxury 4-bed",
    description:
      "A three-level Symphony townhome-style retreat with a king primary bedroom, four beds, three bathrooms, a shared hot tub, private exterior entrance, and excellent Village walkability.",
    image: "https://assets.guesty.com/image/upload/w_1600,q_auto/v1794028881/production/69c579abb700542380959599/llxlecw8sfksxz5hse40.jpg",
    listingHref: "/listings/northlands-walk-to-village-slopes-luxury-4-bed",
    bookUrl:
      "https://www.airbnb.ca/rooms/1566952897757488737?guests=1&adults=1&s=67&unique_share_id=70d8a9c5-be29-49cb-a1de-03c1e0ec667b",
  },
  {
    number: 30,
    name: "Eagle Lodge | Main Village Condo | Walk to Lifts | Free Parking",
    description:
      "A renovated 1-bedroom Town Plaza condo in the centre of Whistler Village, with a king bed, sofa bed, full kitchen, gas fireplace, private balcony, brand-new shared hot tub and gym, free underground parking, and a 7-minute walk to the gondolas.",
    image: "https://assets.guesty.com/image/upload/w_1600,q_auto/v1792473996/production/69c579abb700542380959599/ueuurmmintesdpwm1rdz.jpg",
    listingHref: "/listings/eagle-lodge-main-village-condo",
    bookUrl:
      "https://www.airbnb.ca/rooms/1776955453586628651?guests=1&adults=1&s=67&unique_share_id=d783b88f-c389-425b-9d1e-371e0ddde809",
  },
  {
    number: 31,
    name: "Alpine Escape | Ski-In/Out | Whistler Village",
    description:
      "A 3-bedroom Gables townhome between Whistler Village and the Upper Village, with ski-in/ski-out access about 150 to 200 metres away, both gondolas under 5 minutes, a wood-burning fireplace, dining for 10, and underground parking.",
    image: "https://assets.guesty.com/image/upload/w_1600,q_auto/v1793742831/production/69c579abb700542380959599/wgl5ebxkaocmhtmw88s0.jpg",
    listingHref: "/listings/alpine-escape-ski-in-out-whistler-village",
    bookUrl:
      "https://www.airbnb.ca/rooms/1803047052383490890?guests=1&adults=1&s=67&unique_share_id=a96591df-1eb8-4d11-b26f-6f279e07d0cd",
  },
];

export const allWhistler28Properties: Whistler28Property[] = [
  ...kadenwoodProperties,
  ...largeHomeProperties,
  ...townhomeProperties,
].filter((property) => !isHiddenFromBlogs(property));
