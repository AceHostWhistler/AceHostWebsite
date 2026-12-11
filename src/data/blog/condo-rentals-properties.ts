export interface CondoRentalProperty {
  name: string;
  priceRange: string;
  stats: string;
  paragraphs: string[];
  airbnbHref?: string;
  listingHref?: string;
  imageSrc: string;
  imageAlt: string;
}

/** All AceHost Whistler condo and condo-style rentals for the best-condo-rentals blog */
export const CONDO_RENTAL_PROPERTIES: CondoRentalProperty[] = [
  {
    name: "Marquise Penthouse | Ski-In Ski-Out | Views",
    priceRange: "$650-$1,280+ per night (seasonal)",
    stats:
      "1,100 sq ft | Sleeps 6 | 2 Bedrooms | 3 Beds | 2 Bathrooms | Ski-In/Ski-Out | Glass-Domed Hot Tub & Pool | Fairmont Views",
    paragraphs: [
      "Welcome to Marquise 507, a spacious 2-bedroom, 3-bed penthouse-style retreat on Blackcomb Mountain with ski-in/ski-out access just across the street. Step outside, reach the ski trail within moments, and ski down to the Blackcomb Gondola in minutes.",
      "After skiing, enjoy mountain views, a fireplace, full kitchen, A/C, free underground parking, plus access to the heated outdoor pool, glass-domed hot tub, sauna and gym.",
      "The primary bedroom offers a king bed, private patio access with views, vanity area and direct access to a full bathroom. Bedroom 2 has a queen bed with private ensuite bathroom and bathtub, while a queen pullout sofa in the living room accommodates additional guests.",
    ],
    airbnbHref:
      "https://www.airbnb.ca/rooms/1461637483646115205?guests=1&adults=1&s=67&unique_share_id=9b6640b9-138d-4627-bea4-cb2155e32c72",
    listingHref: "/listings/luxury-3-bed-stunning-views",
    imageSrc: "https://assets.guesty.com/image/upload/w_1600,q_auto/v1792106168/production/69c579abb700542380959599/yeg8qzdhz0g3wgtjbi17.jpg",
    imageAlt: "Marquise Penthouse Whistler condo with Fairmont views",
  },
  {
    name: "Tyndall - Luxury 2 bedroom, Main Whistler Village",
    priceRange: "$400-$1,150+ per night (seasonal)",
    stats:
      "Sleeps 6 | 2.5 Bedrooms | 4 Beds | 2 Bathrooms | Olympic Plaza Views | A/C | In-Suite Laundry",
    paragraphs: [
      "Welcome to this freshly renovated 2.5-bedroom retreat in the heart of Whistler Village, overlooking Olympic Plaza and the surrounding mountains. Sleeping up to 6 guests, the home features two bathrooms, A/C, a full kitchen, in-suite laundry and a cozy living area.",
      "Step outside to restaurants, cafés, shops and après-ski, with Fresh St. Market nearby and the gondolas an easy walk or free shuttle away. Guests also enjoy a shared pool and hot tub, plus one guaranteed underground parking space.",
      "The master bedroom offers a king bed with Olympic Plaza views, bedroom 2 has a bunk with a queen on the bottom and a single on top, and a queen pullout sofa in the living room provides additional sleeping space for up to 6 guests.",
    ],
    airbnbHref:
      "https://www.airbnb.ca/rooms/50025973?guests=1&adults=1&s=67&unique_share_id=04ceb090-1b8e-4e32-972f-d616b380a0a8",
    listingHref: "/listings/whistler-village-views-luxury-2-5-bedroom",
    imageSrc:
      "https://assets.guesty.com/image/upload/w_1600,q_auto/listing_images_s3/production/property-photos/37fadf85563081c39a4172dd09e336866ad099d55892d1cd/69d7edc6b6251600131cbaa6/846b5e3f-a04b-4d-TbM-C",
    imageAlt: "Tyndall Stone Lodge luxe 2 bedroom Whistler Village condo",
  },
  {
    name: "Eagle Lodge | Main Village Condo | Walk to Lifts | Free Parking",
    priceRange: "$200-$900 per night (seasonal)",
    stats:
      "Sleeps 4 | 1 Bedroom | 2 Beds | 1 Bathroom | Walk to Gondolas | Shared Hot Tub & Gym | Free Parking | Whistler Village",
    paragraphs: [
      "Stay in the centre of Whistler Village at this renovated 1-bedroom Eagle Lodge condo in Town Plaza. Walk about 7 minutes to the gondolas, with restaurants, shops, groceries and Olympic Plaza just outside.",
      "The home features a king bedroom, sofa bed, full kitchen, gas fireplace, in-suite laundry, a private balcony and one free underground parking stall. After a day on the mountain, unwind in the building's brand-new shared hot tub or enjoy the brand-new shared gym.",
      "Choose Eagle Lodge when you want a true main-Village 1-bedroom base with free parking, walkable lift access, a renovated single-level layout, and shared hot tub and gym access.",
    ],
    airbnbHref:
      "https://www.airbnb.ca/rooms/1776955453586628651?guests=1&adults=1&s=67&unique_share_id=d783b88f-c389-425b-9d1e-371e0ddde809",
    listingHref: "/listings/eagle-lodge-main-village-condo",
    imageSrc: "https://assets.guesty.com/image/upload/w_1600,q_auto/v1792473996/production/69c579abb700542380959599/ueuurmmintesdpwm1rdz.jpg",
    imageAlt: "Eagle Lodge renovated 1-bedroom Whistler Village condo with fireplace",
  },
  {
    name: "Raven Nest | Ski-In Ski-Out | Hot Tub | Views",
    priceRange: "$2,000-$4,000 per night (seasonal)",
    stats:
      "Sleeps 8 | 4 Bedrooms | 4 King Beds | 3.5 Bathrooms | Ski-in/Ski-out | Private Hot Tub | Sauna | Mountain Views",
    paragraphs: [
      "Welcome to Raven's Nest, a beautifully renovated Whistler chalet with breathtaking mountain views, 3 king bedrooms and an additional king-bed den. Enjoy ski-in/ski-out access via a short walk to the run, then return to your private hot tub on the upper deck off the living room.",
      "After skiing, step from the top-floor living room onto the upper deck for a soak in the private hot tub, or use the sauna through the primary ensuite. A gas fireplace, premium kitchen and Sonos sound make the living level an easy place to settle in, with mountain views throughout.",
      "Whistler Village is about a 15-minute walk or a 2-minute drive for dining, shopping and apres. Garage parking, mudroom ski storage and a boot dryer keep ski days practical.",
    ],
    airbnbHref:
      "https://www.airbnb.ca/rooms/1300258964918876012?guests=1&adults=1&s=67&unique_share_id=d7c3a27e-f05e-498b-a7dd-da59b54af9bf",
    listingHref: "/listings/ravens-nest-ski-in-ski-out-views",
    imageSrc: "https://assets.guesty.com/image/upload/w_1600,q_auto/listing_images_s3/production/property-photos/37fadf85563081c39a4172dd09e336866ad099d55892d1cd/6abfdec56dadb30011145d50/72b33b0a-9dfc-43-iq5Dm",
    imageAlt: "Raven's Nest ski-in/ski-out chalet with hot tub and mountain views",
  },
  {
    name: "The Aspens | On-Hill Ski-In/Out | Hot Tubs | 2 BDR",
    priceRange: "$350-$1,300 per night (seasonal)",
    stats:
      "Sleeps 6 | 2 Bedrooms | 4 Beds | 2 Bathrooms | Ski-in/Ski-out | Pool & Three Hot Tubs | Upper Village Location",
    paragraphs: [
      "Welcome to one of the most convenient ski-in/ski-out locations on Blackcomb Mountain. This ground-floor 2-bedroom home at The Aspens sits just steps from the slopes and is the closest unit in the building to the pool and three hot tubs.",
      "Inside, enjoy a king primary suite, twin bedroom, fireplace, full kitchen, patio and BBQ. The living room includes a pullout sofa bed that can accommodate 2 additional guests, bringing the home's maximum occupancy to 6. Ski rentals are available right in the building, while Upper Village, Whistler Village, Lost Lake and year-round trails are all within easy reach.",
      "The pool and hot tub area is only steps from this particular unit, making it incredibly easy to head out for a soak after skiing and return home without crossing the entire building.",
    ],
    airbnbHref:
      "https://www.airbnb.com/rooms/1072474554447345991?guests=1&adults=1&s=67&unique_share_id=e556b35c-05b5-40b6-91e1-5304ffafc23b",
    listingHref: "/listings/whispering-pines-ski-in-ski-out",
    imageSrc: "https://assets.guesty.com/image/upload/w_1600,q_auto/v1791925752/production/69c579abb700542380959599/s3ofmmwodtb6oyilhlx5.jpg",
    imageAlt: "The Aspens | 2-Bed Ski in/Out condo in Upper Village",
  },
  {
    name: "Ski-In Ski-Out Penthouse | Pool - Hot Tub - Views",
    priceRange: "$500-$3,000 per night (seasonal)",
    stats:
      "Sleeps 7 | 2 Bedrooms | 4 Beds | 2 Baths | Ski-in/ski-out | Year-round pool, hot tub, gym & sauna | Woodrun Lodge Blackcomb",
    paragraphs: [
      "This top-floor penthouse at Woodrun Lodge sits directly on Blackcomb Mountain, with genuine ski-in/ski-out access along Merlin's ski run. Exposed timber beams, vaulted ceilings and floor-to-ceiling windows give it the feel of a luxury log chalet, with Sonos throughout, cable TV, high-speed Wi-Fi and mountain views from the living space and private balcony.",
      "Sleeps 7 across a King suite, a Queen/Twin bunk bedroom and a Queen sofa bed. Guests get 2 guaranteed free underground parking spots, 2 ski lockers, a boot dryer, AC and elevator access, plus Woodrun Lodge's year-round heated outdoor pool, hot tub, gym and sauna.",
      "The Fairmont is about a one to two-minute downhill walk, Upper Village is a few minutes away, and Whistler Village is about a 10 to 15-minute walk. Choose Woodrun when you want a true luxury ski-in/ski-out penthouse without booking a full chalet.",
    ],
    airbnbHref:
      "https://www.airbnb.ca/rooms/1793052831212188813?guests=1&adults=1&s=67&unique_share_id=4f348638-18e8-466a-8f34-a14692786d25",
    listingHref: "/listings/woodrun-2-bed",
    imageSrc: "https://assets.guesty.com/image/upload/w_1600,q_auto/v1791749749/production/69c579abb700542380959599/m4eragljthh6yj66otmm.jpg",
    imageAlt: "Woodrun Lodge ski-in ski-out penthouse on Blackcomb Mountain",
  },
  {
    name: "Alpine Escape | Ski-In/Out | Whistler Village",
    priceRange: "$575-$3,450 per night (seasonal)",
    stats:
      "Sleeps 8 | 3 Bedrooms | 5 Beds | 2 Baths | Ski-in/ski-out | Both gondolas under 5 minutes | The Gables",
    paragraphs: [
      "Stay in one of Whistler's rarest locations at Gables 11, perfectly positioned between Whistler Village and the Upper Village. Ski-in/ski-out access is about 150 to 200 metres from the complex, and both gondolas are less than a 5-minute walk away.",
      "This 3-bedroom, 2-bath chalet-style retreat has vaulted ceilings, a wood-burning fireplace, 2 King bedrooms, a bunk room, a dining table for 10, and secure underground parking. Sleeps 8 with a living-room sofa bed.",
      "Walk to the Upper Village, Fairmont, Four Seasons, and the main Village Stroll without needing a car. The Valley Trail runs beside the complex for summer biking, Lost Lake, and Village patios.",
    ],
    airbnbHref:
      "https://www.airbnb.ca/rooms/1803047052383490890?guests=1&adults=1&s=67&unique_share_id=a96591df-1eb8-4d11-b26f-6f279e07d0cd",
    listingHref: "/listings/alpine-escape-ski-in-out-whistler-village",
    imageSrc: "https://assets.guesty.com/image/upload/w_1600,q_auto/v1793742831/production/69c579abb700542380959599/wgl5ebxkaocmhtmw88s0.jpg",
    imageAlt: "Gables 11 Alpine Escape dining and living room with snowy Village views",
  },
  {
    name: "Pinnacle Ridge 23 | Ski-In/Out | Hot Tub | Village",
    priceRange: "$1,365-$3,675+ per night (seasonal)",
    stats:
      "Sleeps 14 | 6 Bedrooms | 10 Beds | 5.5 Bathrooms | Ski-in/Ski-out | Private Hot Tub | Blackcomb",
    paragraphs: [
      "Stay in one of Whistler's best ski-in/ski-out neighbourhoods at Pinnacle Ridge 23, a renovated 6-bedroom mountain home sitting slopeside on Blackcomb's main ski run. After skiing, return home to a private outdoor hot tub, gas fireplace and spacious living areas. Both Upper Village and Whistler Village are walking distance.",
      "The chef's kitchen seats 13 or more at the dining table, with extra seating at the island. Sleeps 14 across 6 bedrooms, with a bonus den for extra twin beds. Ski access is about a 2-minute walk from the door.",
      "Choose Pinnacle Ridge 23 when you want true ski-in/ski-out convenience, Village walkability, and a full 6-bedroom layout without booking a Kadenwood estate.",
    ],
    airbnbHref:
      "https://www.airbnb.ca/rooms/1786522789927072620?guests=1&adults=1&s=67&unique_share_id=1ad241f6-75d1-46d5-9f48-9edb942d47f4",
    listingHref: "/listings/pinnacle-ridge-23",
    imageSrc:
      "https://assets.guesty.com/image/upload/w_1600,q_auto/v1792197239/production/69c579abb700542380959599/zecifomcygkc4cfnxtcn.jpg",
    imageAlt: "Pinnacle Ridge 23 ski-in ski-out townhome with gondola views",
  },
  {
    name: "Le Chamois | Ski-In/Out | 2 Bed | Blackcomb",
    priceRange: "$350-$1,200 per night (seasonal)",
    stats:
      "Sleeps 4 | 1 Bedroom | 2 Beds | 2 Bathrooms | Walk to Gondola | Free Parking",
    paragraphs: [
      "Welcome to Le Chamois, one of Whistler's most sought-after ski locations at the base of Blackcomb Mountain. The Blackcomb Gondola and ski-out are only about a 2-minute walk away, making mountain days effortless.",
      "This contemporary 1-bedroom, 2-bath retreat features a king suite, flexible Murphy bedroom and free underground parking. After skiing, enjoy the outdoor pool, hot tub and gym, with the Fairmont, Upper Village dining and Whistler Village all within easy walking distance.",
      "A personal ski locker is included, and one complimentary underground parking space makes this one of the most convenient Upper Village bases for ski-focused trips.",
    ],
    airbnbHref:
      "https://www.airbnb.ca/rooms/1015303987589924725?guests=1&adults=1&s=67&unique_share_id=1d282b7d-e5fc-4539-b272-d5d4809bf789",
    listingHref: "/listings/ski-in-ski-out-walk-to-lifts-2-bed",
    imageSrc: "https://assets.guesty.com/image/upload/w_1600,q_auto/listing_images_s3/production/property-photos/37fadf85563081c39a4172dd09e336866ad099d55892d1cd/69d7edf41d961d0014d821ba/5f9647e8-dce0-4b-0lXW4",
    imageAlt: "Le Chamois ski-in ski-out condo at Blackcomb base",
  },
  {
    name: "Marquise 2 Bed | Ski-In/Ski-Out | Whistler Village",
    priceRange: "$160-450 per night (seasonal)",
    stats:
      "Sleeps 4 | 1 Bedroom | 2 Beds | 1 Bathroom | Ski-in/Ski-out | Free Parking | Upper Village",
    paragraphs: [
      "Welcome to this ski-in/ski-out retreat at The Marquise, perfectly positioned on Blackcomb Mountain. This main-floor condo features a brand-new Puffy Royal King bed, Queen pullout sofa, fireplace, in-unit washer and dryer, private ski storage and free parking.",
      "After skiing, unwind in the heated outdoor pool, hot tub or gym, then walk to Upper Village, the Fairmont and Four Seasons in about 5 minutes. In summer, Whistler Village, Lost Lake, biking trails and mountain adventures are all close by.",
      "Secure ski storage is included, and one complimentary parking space is included with your stay, a rare combination for a ski-in/ski-out Whistler condo.",
    ],
    airbnbHref:
      "https://www.airbnb.ca/rooms/1370367404602078616?guests=1&adults=1&s=67&unique_share_id=eb381b39-e67d-44ea-9d7c-2de2e1b5fa20",
    listingHref: "/listings/marquise-2-bed-ski-in-ski-out",
    imageSrc: "https://assets.guesty.com/image/upload/w_1600,q_auto/v1791832163/production/69c579abb700542380959599/yvzpkwotsjvzxmvcblzu.jpg",
    imageAlt: "Marquise 2 Bed ski-in ski-out condo on Blackcomb",
  },
  {
    name: "Luxury 6-Bedroom | Whistler Village | Blueberry",
    priceRange: "$750-$1,800 per night Summer | $1,200-$2,600 Winter (seasonal)",
    stats:
      "Sleeps 12 | 6 Bedrooms | 10 Beds | 3 Bathrooms | Blueberry Hill | EV Charging | Forest Views | Summer A/C",
    paragraphs: [
      "Welcome to this beautifully renovated 6-bedroom retreat in Whistler's peaceful Blueberry Hill neighbourhood. Designed with Restoration Hardware and Rove Concepts furnishings, the home sleeps 12 across 10 beds and offers forest views, premium Puffy mattresses, ski and bike storage, summer A/C, and free EV charging.",
      "Whistler Village, the ski lifts and nearby lakes are only a 3 to 4 minute drive away. Bathroom renovation completed November 22, 2026, with new RH vanities and glass instead of curtains. Two garage parking spots (a rare find), free Level 2 EV charging, and a shuttle out front every 15 minutes keep the stay practical.",
      "Choose Blueberry 306 when your group wants six bedrooms and a quieter residential setting, with the Village and gondolas still just a few minutes away.",
    ],
    airbnbHref:
      "https://www.airbnb.ca/rooms/1551638001847968788?guests=1&adults=1&s=67&unique_share_id=ff68258e-d89f-4493-8e79-fd85820e6872",
    listingHref: "/listings/luxury-6-bedroom-whistler-village-blueberry",
    imageSrc:
      "https://assets.guesty.com/f/A1SU01M8FTG7KNX6YX7J8DQB0NQJDN/v1",
    imageAlt: "Luxury six-bedroom Ravencrest condo rental in Blueberry Hill Whistler",
  },
  {
    name: "Whistler Village - Private Hot Tub - Walk to Hill",
    priceRange: "$500-$2,000 per night (seasonal)",
    stats:
      "Sleeps 8 | 3 Bedrooms | 5 Beds | 3 Bathrooms | Private Hot Tub | Walk to Gondola | Village Location",
    paragraphs: [
      "Valhalla Peaks is a spacious 3-bedroom Whistler Village townhome in Village North, directly across from Marketplace and Fresh St. Market, Whistler's largest full-service grocery store. A private balcony hot tub, gas fireplace, and three full bathrooms give groups the space and privacy of a home with everything just outside the door.",
      "The Village Stroll begins steps away, with restaurants, shops, après-ski, and the Whistler Village Gondola approximately a 12-minute walk. After skiing, soak in your private hot tub with peak views, then walk to dinner without touching your car.",
      "With underground parking, ski and bike storage, portable A/C in summer, Valley Trail access, and AceHost support throughout your stay, Valhalla Peaks is ideal for families or friends who want village convenience, hot tub time, and a quieter residential feel.",
    ],
    airbnbHref:
      "https://www.airbnb.ca/rooms/1693450379764005787?guests=1&adults=1&s=67&unique_share_id=bd20bf84-b138-4958-9dc8-9128130a2028",
    listingHref: "/listings/valhalla-unit-33-village",
    imageSrc: "https://assets.guesty.com/image/upload/w_1600,q_auto/v1791777993/production/69c579abb700542380959599/p6vpsnsrvy6adnhh3olz.jpg",
    imageAlt: "Valhalla Peaks luxury 3-bed Whistler Village condo with private hot tub",
  },
  {
    name: "Whistler Village Penthouse 4-Bed - Ski in Ski out",
    priceRange: "$450-$1,700 per night (seasonal)",
    stats:
      "Sleeps 7 | 2 Bedrooms | 4 Beds | 2 Bathrooms | Private Hot Tub | Walk to Gondolas | Village Location",
    paragraphs: [
      "This Hearthstone Lodge penthouse is a 2-level alpine retreat steps from the Whistler and Blackcomb gondolas, with a private balcony hot tub, wood-burning fireplace, exposed log beams, and complimentary parking.",
      "High ceilings, mountain views, and classic Whistler character make it an ideal gathering space after skiing. The grocery store and BC Liquor are directly downstairs, with top Village restaurants and apres-ski just outside the door.",
      "Once you arrive and park, you can walk almost everywhere, from morning lift lines to evening dinners, without needing your car again.",
    ],
    airbnbHref:
      "https://www.airbnb.ca/rooms/1471251206220643818?guests=1&adults=1&s=67&unique_share_id=0ec28644-49fa-4b63-9276-7e5f5c6a1153",
    listingHref: "/listings/whistler-village-penthouse",
    imageSrc:
      "https://assets.guesty.com/image/upload/w_1600,q_auto/v1795033212/production/69c579abb700542380959599/g4vnnaxra0sz3zgmgbkn.jpg",
    imageAlt: "Whistler Village penthouse with private hot tub near the gondola",
  },
  {
    name: "Whistler Village Penthouse - 3 BDR - Walk to Ski",
    priceRange: "$500-$1,200 Summer | $750-$1,500 Winter (seasonal)",
    stats:
      "Sleeps 8 | 3 Bedrooms | 5 Beds | 2 Bathrooms | Penthouse | Walk to Gondolas | Free Parking",
    paragraphs: [
      "Welcome to the Penthouse unit in the iconic Tyndall Lodge building, located in the heart of Whistler Village. This bright and spacious home sits right in the centre of the main Whistler Village, steps from the famous Olympic Rings and only a short walk to both Whistler and Blackcomb gondolas.",
      "Hosting up to 8 guests comfortably, the home features 3 sleeping areas, 5 beds, and two full bathrooms. One of the highlights is the unique loft bedroom with bunkbeds, tall ceilings and a cozy chalet feel that kids and extra guests absolutely love.",
      "Enjoy a fully equipped kitchen, spacious living room, complimentary underground parking, and access to the building's shared pool and hot tub, location and layout doesn't get any better than this.",
    ],
    airbnbHref:
      "https://www.airbnb.ca/rooms/1595039212030139605?guests=1&adults=1&s=67&unique_share_id=dc75c08b-e1ae-46ae-8b17-0587b742fa45",
    listingHref: "/listings/whistler-village-penthouse-3-bdr-walk-to-ski",
    imageSrc: "https://assets.guesty.com/image/upload/w_1600,q_auto/listing_images_s3/production/property-photos/37fadf85563081c39a4172dd09e336866ad099d55892d1cd/69d7ee615213a20013c3f31d/c6fd319c-158c-47-bc3Tj",
    imageAlt: "Whistler Village Tyndall Lodge penthouse walk to ski",
  },
  {
    name: "Symphony - Walk to village & slopes - Luxury 4-bed",
    priceRange: "$500-$1,200 Summer | $750-$1,500 Winter (seasonal)",
    stats:
      "Sleeps 6 | 2 Bedrooms | 4 Beds | 3 Bathrooms | Shared Hot Tub | Village Location | Private Exterior Entrance",
    paragraphs: [
      "This Symphony Building townhome-style retreat offers a private three-level layout with its own exterior entrance – more space and privacy than a typical Village condo. The primary bedroom has a king bed with ensuite bathroom, bedroom two offers two Murphy singles with its own ensuite, and a pullout sofa in the living room adds flexibility. Three full bathrooms, a shared hot tub steps from the door, and complimentary underground parking make it ideal for families and small groups.",
      "Fresh St. Market is directly across the street, with Marketplace, restaurants, and the Racquet & Pickleball Club all nearby. The gondolas and ski lifts are an easy 12–15 minute walk, so a car is rarely needed once you arrive.",
      "Choose Symphony when you want townhome privacy with central Village access – especially if multiple bathrooms and a true front door matter for your group.",
    ],
    airbnbHref:
      "https://www.airbnb.ca/rooms/1566952897757488737?guests=1&adults=1&s=67&unique_share_id=70d8a9c5-be29-49cb-a1de-03c1e0ec667b",
    listingHref: "/listings/northlands-walk-to-village-slopes-luxury-4-bed",
    imageSrc:
      "https://assets.guesty.com/image/upload/w_1600,q_auto/v1794028881/production/69c579abb700542380959599/llxlecw8sfksxz5hse40.jpg",
    imageAlt: "Northlands Symphony luxury 4-bed village condo walk to slopes",
  },
  {
    name: "Bluffs - Luxury 2 Bed Ski in Ski out - Views!",
    priceRange: "$380-$950 Summer | $500-$1,350 Winter (seasonal)",
    stats:
      "Sleeps 6 | 2 Bedrooms | 3 Beds | 2 Bathrooms | Ski-in/Ski-out | Shared complex hot tub | Ski-boot dryer | Creekside/Taluswood",
    paragraphs: [
      "Ski Whistler's legendary Dave Murray Downhill, home of the 2010 Winter Olympics, from this two-bedroom Taluswood retreat. A short walk brings you to the ski access bridge, then ski directly down to the Creekside Gondola. King and queen suites, a ski-boot dryer in the mudroom, heated bathroom floors and a chef-ready kitchen make it feel far larger than a typical Creekside base.",
      "Shared complex hot tub access, two underground parking stalls plus outdoor parking, portable AC from May to November, and dedicated ski and bike storage simplify every ski day.",
      "For skiers who prioritize slope access and Creekside calm over village bustle, Bluffs is one of the most compelling ski-in/ski-out condos on the AceHost roster.",
    ],
    airbnbHref:
      "https://www.airbnb.com/rooms/1693549013411163327?guests=1&adults=1&s=67&unique_share_id=759d2f0b-5f96-4039-b45f-18a842fc59f7",
    listingHref: "/listings/bluffs-unit-4-taluswood",
    imageSrc: "https://assets.guesty.com/image/upload/w_1600,q_auto/v1792856185/production/69c579abb700542380959599/sjxevojk3uaiikfdskos.jpg",
    imageAlt: "Bluffs luxury ski-in ski-out Creekside condo with mountain views",
  },
  {
    name: "Bluffs #8 - Luxury 3 Bed - Ski in Ski out - Views!",
    priceRange: "$450-$1,200+ Summer | $750-$1,600+ Winter (seasonal)",
    stats:
      "Sleeps 10 | 3 Bedrooms | 7 Beds | 2 Bathrooms | Ski-in/Ski-out | Shared Hot Tub | Taluswood",
    paragraphs: [
      "Ski Whistler's legendary Dave Murray Downhill, home of the 2010 Winter Olympics, from this 3-bedroom Taluswood retreat. Just a 2 to 3-minute walk to the ski access bridge, then a quick 3 to 4-minute ski to the Creekside Gondola. With a King suite, Queen bedroom, four Twin bunk beds and a Queen sofa bed, the home sleeps up to 10 guests and is ideal for families and groups who want Creekside slope access.",
      "The open-concept main level combines kitchen, dining and living areas with a gas fireplace, Smart TV and a covered balcony with BBQ and outdoor dining. A shared complex hot tub, two underground parking stalls, outdoor parking for larger vehicles and secure ski and bike storage make every season comfortable.",
      "For skiers and families who want true Dave Murray access, elevated views over Whistler Village and a 3-bedroom layout in Taluswood, Bluffs #8 is one of the strongest ski-in/ski-out condo options in the AceHost collection.",
    ],
    airbnbHref:
      "https://www.airbnb.ca/rooms/1747927495845801389?guests=1&adults=1&s=67&unique_share_id=99456c1e-0b4a-4b30-933f-0c8270cc0adb",
    listingHref: "/listings/bluffs-unit-8-taluswood",
    imageSrc: "https://assets.guesty.com/image/upload/w_1600,q_auto/v1788565388/production/69c579abb700542380959599/lxyxtvbida92wonpyguq.jpg",
    imageAlt: "Bluffs #8 luxury 3-bed ski-in ski-out condo in Taluswood Whistler",
  },
  {
    name: "Cozy Lakefront Whistler Condo | Mountain View",
    priceRange: "$250-$800 Summer | $500-$1,300 Winter (seasonal)",
    stats:
      "Sleeps 7 | 2 Bedrooms | 5 Beds | 2 Bathrooms | Green Lake Views | Nicklaus North | 5 to 7 Min to Village",
    paragraphs: [
      "Wake up to Green Lake and mountain views from this stylish top-floor 2BR/2BA retreat at prestigious Nicklaus North. Sleeping 7, the home features high ceilings, a fireplace, full kitchen and a 200 sq. ft. patio overlooking the golf course.",
      "Table Nineteen is just downstairs, with golf and the Valley Trail outside your door. Whistler Village and the gondolas are a 5 to 7-minute drive from the quieter north side, so you avoid the heavier Creekside-to-Village traffic. Free underground parking is included, with additional outdoor parking normally available.",
      "Choose Nicklaus North when you want Green Lake views, golf-course access and a quieter stay, without giving up a short drive to the Village and gondolas.",
    ],
    airbnbHref:
      "https://www.airbnb.ca/rooms/1305524887656641858?guests=1&adults=1&s=67&unique_share_id=23663c37-e33a-445b-a53c-6f927f30d084",
    listingHref: "/listings/cozy-lakefront-whistler-condo-mountain-view",
    imageSrc:
      "https://assets.guesty.com/image/upload/w_1600,q_auto/listing_images_s3/production/property-photos/37fadf85563081c39a4172dd09e336866ad099d55892d1cd/69d7ecea5213a20013c3a66e/3c596057-001e-42-bFJtF",
    imageAlt: "Cozy lakefront Whistler condo at Nicklaus North with mountain views",
  },
  {
    name: "Blackcomb Greens Luxury Townhouse",
    priceRange: "$500-$1,200 per night (seasonal)",
    stats:
      "Sleeps 8 | 3 Bedrooms | 4 Beds | 2.5 Bathrooms | Upper Village | Mountain Views",
    paragraphs: [
      "Blackcomb Greens offers a spacious three-bedroom townhouse layout with modern finishes and easy access to Whistler's Upper Village and Blackcomb base area. With room for up to eight guests, it works well for families who want condo-style amenities with more square footage than a typical village apartment.",
      "Expect a fully equipped kitchen, comfortable living spaces, and a location that keeps you close to skiing, dining, and village strolls without the premium price tag of slope-side penthouses.",
      "Contact AceHost for availability and booking details on this Upper Village favorite.",
    ],
    listingHref: "/listings/marquise-2-bed-ski-in-ski-out",
    imageSrc: "https://assets.guesty.com/image/upload/w_1600,q_auto/listing_images_s3/production/property-photos/37fadf85563081c39a4172dd09e336866ad099d55892d1cd/69d7ee1b693df70013935fe3/d83bc351-56d2-42--40IX",
    imageAlt: "Blackcomb Greens luxury townhouse in Upper Village Whistler",
  },
];
