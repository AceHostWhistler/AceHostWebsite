import type { ListingWriteupContent } from "@/components/listingWriteup";
import {
  ACEHOST_INCLUDED_SKI,
  ACEHOST_REACH_OUT_NOTE,
  ACEHOST_SKI_PASS_NOTE,
  ACEHOST_VIP_CONCIERGE_NOTE,
  acehostStay,
} from "./shared";

const snowberryWriteup: ListingWriteupContent = {
  intro: {
    paragraphs: [
      "Discover your home away from home in beautiful Whistler! Our cozy 2 bedroom, 2 bathroom home is perfect for your mountain adventure. Enjoy a fully equipped kitchen, comfortable bedrooms, and a warm living area with a wood-burning fireplace. Plus, you'll appreciate the convenience of secure underground parking and a private ground-floor patio. With easy access to all the action and thoughtful amenities, this is the perfect place to unwind after a big day. Book now and make unforgettable memories!",
    ],
    highlights: [
      "Sleeps 4 guests",
      "Ski-in access, snow permitting",
      "Complimentary Village shuttle",
      "Wood-burning fireplace",
      "Private ground-floor patio",
      "Secure underground parking",
      "2 bedrooms on separate floors",
      "In-suite washer and dryer",
    ],
  },
  residence: {
    title: "The Residence",
    imageSide: "right",
    image: {
      photoIndex: 0,
      alt: "Snowberry living room with wood-burning fireplace",
    },
    paragraphs: [
      "Welcome to Snowberry, a charming two-bedroom mountain townhome tucked away in one of Whistler's most desirable neighbourhoods, the Blackcomb Benchlands. Surrounded by beautiful evergreens and conveniently located between the base of Blackcomb Mountain and Lost Lake, this home offers a peaceful setting while keeping you within walking distance of some of Whistler's best restaurants, cafes, ski lifts and outdoor activities. With two bedrooms on separate floors, two full bathrooms and comfortable living spaces, the home is particularly well suited for two couples, small families or friends travelling together.",
      "The inviting living room features comfortable seating, a flat-screen TV and a traditional wood-burning fireplace. There's something particularly special about coming home after a day on the mountain, lighting a fire and settling in for the evening. The fully equipped kitchen has everything you need to prepare meals throughout your stay, whether you're making a quick breakfast before catching the first gondola or enjoying a relaxed dinner at home. During the warmer months, the private ground-floor patio is a wonderful spot to enjoy your morning coffee or an evening glass of wine surrounded by Whistler's natural beauty.",
      "The primary bedroom occupies the upper level, offering additional privacy, a comfortable queen-size bed and a private ensuite bathroom. The second bedroom is on the main level, with a king-size bed and convenient access to the second full bathroom. Both bedrooms are furnished with quality linens, comfortable bedding and fresh towels for your stay.",
      "Enjoy convenient access to both Whistler and Blackcomb Mountains. The complimentary shuttle stops directly outside the complex and provides easy access to the lifts. When snow conditions permit, guests can ski back via the Home Run ski trail, which finishes just across the street from Snowberry. Please note that this property offers ski-in access only. For morning access to the mountain, guests can take the complimentary shuttle or walk to the Blackcomb Gondola.",
      "The Benchlands is one of our favourite neighbourhoods during the summer months. Walk to Lost Lake for an afternoon swim, explore the nearby mountain biking and hiking trails, or enjoy a round of golf at the Fairmont Chateau Whistler Golf Club. The nearby Valley Trail also provides easy access to Whistler's beautiful lakes, parks and surrounding neighbourhoods.",
    ],
  },
  location: {
    title: "Location",
    imageSide: "left",
    image: {
      photoIndex: 17,
      alt: "Snowberry private ground-floor patio",
    },
    paragraphs: [
      "Snowberry is located in the prestigious Blackcomb Benchlands, one of Whistler's most sought-after residential and vacation neighbourhoods. Known for its beautiful forested surroundings, luxury mountain homes and proximity to Blackcomb Mountain, the Benchlands offers a quieter, more residential atmosphere while remaining close to everything Whistler has to offer.",
      "Just a short walk away, the Upper Village is home to the iconic Fairmont Chateau Whistler, the Blackcomb Gondola, ski rental shops, restaurants, cafes and some excellent apres-ski options. A few of our favourite nearby experiences include apres-ski at The Mallard Lounge inside the Fairmont Chateau Whistler, breakfast or coffee in the Upper Village, swimming and paddleboarding at Lost Lake during summer, cross-country skiing and snowshoeing around Lost Lake during winter, golfing at the Fairmont Chateau Whistler Golf Club, exploring Whistler's extensive Valley Trail network, and dining and shopping in Whistler Village.",
      "Whether you're visiting for a ski holiday, a summer getaway or a relaxing mountain escape, this location is fantastic year-round.",
    ],
  },
  bedrooms: {
    title: "Bedroom Layout",
    summary: "Up to 4 guests across 2 bedrooms and 2 beds.",
    floors: [
      {
        label: "Upper level",
        bedrooms: [
          {
            name: "Bedroom 1",
            details:
              "Queen bed and private ensuite. Sleeps 2.",
          },
        ],
      },
      {
        label: "Main level",
        bedrooms: [
          {
            name: "Bedroom 2",
            details:
              "King bed with convenient access to the second full bathroom on the main floor. Sleeps 2.",
          },
        ],
      },
    ],
  },
  stay: acehostStay({ included: [...ACEHOST_INCLUDED_SKI] }),
  other: {
    title: "Other details",
    guestAccess: [
      "Guests will have exclusive access to the entire two-bedroom, two-bathroom townhome throughout their stay, including the private outdoor patio, fully equipped kitchen and in-suite laundry facilities. Complimentary secure underground parking is included with your reservation. Detailed check-in instructions, parking information and everything you need to know about the property will be provided before your arrival.",
    ],
    notes: [
      ACEHOST_VIP_CONCIERGE_NOTE,
      ACEHOST_SKI_PASS_NOTE,
      "Ski-in access is available via the Home Run trail when snow conditions permit. The trail finishes across the street from the Snowberry complex, followed by a short walk to the townhome. Please note that this property offers ski-in access only. For morning access to the mountain, guests can take the complimentary shuttle or walk to the Blackcomb Gondola.",
      "The townhome is spread across two levels, with the primary bedroom and ensuite bathroom upstairs. The second bedroom, main bathroom, kitchen and living area are located on the main floor.",
      "The property comfortably accommodates a maximum of four guests, with one king bed and one queen bed.",
      "Snowberry is a quiet residential complex. We kindly ask guests to respect neighbouring residents and maintain reasonable noise levels throughout their stay.",
      "We recommend arranging ski rentals, lessons, transportation and popular restaurant reservations in advance, particularly during Christmas, New Year's and peak ski season. Our concierge team would be happy to assist.",
      ACEHOST_REACH_OUT_NOTE,
    ],
    registration: [
      "Municipal registration number: 00012128",
      "Provincial registration number: H921234802",
    ],
  },
};

export default snowberryWriteup;
