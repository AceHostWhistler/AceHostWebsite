import type { FaqItem } from "@/lib/seo/schema";
import type { TestimonialItem } from "@/data/homepageTestimonials";

export const LIST_PROPERTY_CANONICAL = "https://www.acehost.ca/list-property";

export const ACEHOST_AIRBNB_PROFILE_URL =
  "https://www.airbnb.ca/users/show/425922828";

export const TRUST_STATS = [
  { value: "4.92", label: "Guest Rating on Airbnb" },
  { value: "1,205+", label: "Airbnb Guest Reviews" },
  { value: "Superhost", label: "Airbnb Status" },
  { value: "Premier Host", label: "Vrbo Status" },
  { value: "Local", label: "Whistler-Based Team" },
];

export interface OwnerBenefitCard {
  title: string;
  description: string;
  imageSrc?: string;
  imageAlt?: string;
}

export const OWNER_BENEFIT_CARDS: OwnerBenefitCard[] = [
  {
    title: "Daily Revenue Management",
    description:
      "Nightly rates are one of the biggest drivers of what a home earns. We review your pricing daily, and more often when booking activity changes, so your calendar stays aligned with demand.",
  },
  {
    title: "Broad Market Exposure",
    description:
      "Your home is listed on Airbnb, Vrbo, Booking.com, and AceHost.ca, and promoted across Google and social media. Many of our stays also come through relationships: returning families, referrals, and travel advisors looking for the right home for their clients.",
  },
  {
    title: "Responsive Guest Support",
    description:
      "Small details often shape a guest's experience: parking, ski school, and getting comfortable in the home. Our Whistler team supports guests from their first message, helps them settle in, and remains available through checkout.",
  },
  {
    title: "Hands-On Property Care",
    description:
      "We coordinate housekeeping, inspections, inventory, and visits between stays. Our full-time team includes a member with a contracting background, so maintenance issues are assessed in person and directed to the right trade quickly.",
  },
  {
    title: "VIP Concierge",
    description:
      "From airport transfers and lift tickets waiting at the door to a private chef for the evening, guests can plan their entire trip with us. This level of service is often what sets your home apart and brings guests back season after season.",
  },
  {
    title: "Smart Investment Advice",
    description:
      "Before you invest in new furniture, beds, or renovations, we help you weigh each decision against what guests in Whistler are booking. One home may benefit from a king suite; another from a bunk room. Our recommendations are based on real booking data.",
  },
  {
    title: "Damage Handled for You",
    description:
      "If something is damaged during a stay, we document it, follow up with the guest or booking platform, and arrange the repair or replacement. You'll hear from a team member who has seen the issue first-hand.",
  },
  {
    title: "Your Home, Your Way",
    description:
      "Enjoy flexible owner stays, clear reporting on every booking, and a local team available seven days a week. Reserve a family weekend, review performance with Ben, or request a check-in on the property at any time.",
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    number: "01",
    title: "Tell Us About Your Property",
    description:
      "Send us the property address or a few details about the home.",
  },
  {
    number: "02",
    title: "Receive Your Revenue Estimate",
    description:
      "We assess the property, neighbourhood, competition, amenities, and rental potential.",
  },
  {
    number: "03",
    title: "Meet & Prepare",
    description:
      "We'll tour the home and identify opportunities to improve presentation, amenities, guest experience, and revenue.",
  },
  {
    number: "04",
    title: "We Take It From Here",
    description:
      "AceHost manages photography, listings, pricing, guests, housekeeping, maintenance coordination, and owner reporting.",
  },
];

export const SERVICE_CATEGORIES = [
  {
    title: "Marketing & Bookings",
    intro: "Your home is marketed across multiple channels, with pricing adjusted to demand.",
    items: [
      "Airbnb, Vrbo, Booking.com, Expedia, and AceHost.ca",
      "Direct bookings, returning guests, and luxury travel agents",
      "Google, social media, and local referrals",
      "Daily pricing based on demand, season, and events",
    ],
  },
  {
    title: "Your Home & the Guest Stay",
    intro: "Every stay is prepared to a high standard, with local support for every guest.",
    items: [
      "Inspections before arrival and after checkout",
      "Professional housekeeping and inventory",
      "Maintenance coordinated with local trades",
      "Guest support and concierge for private chefs, transportation, skiing, and dining",
    ],
  },
  {
    title: "Working With You",
    intro: "Stay fully informed without managing the day-to-day.",
    items: [
      "Clear monthly payouts and reporting",
      "Flexible owner stays: year-round, seasonal, or select dates",
      "A responsive local team, seven days a week",
      "Honest guidance on furnishings, amenities, and presentation",
    ],
  },
];

export const SHOWCASE_PROPERTY_IDS = [
  "two-cedars",
  "chalet-la-forja",
  "panoramic-estate",
  "timbervue-luxury-ski-in-ski-out-kadenwood",
  "heron-views-whistler",
  "luxury-ski-in-ski-out-7-bedroom-kadenwood",
];

export const SHOWCASE_CONDO_PROPERTY_IDS = [
  "luxe-5-bed-scandinave-retreat",
  "whistler-village-penthouse-3-bdr",
  "luxury-6-bedroom-blueberry",
  "woodrun-2-bed",
  "valhalla-unit-33-village",
  "luxury-3-bed-stunning-views",
  "marquise-2-bed",
];

export const BOOKING_PLATFORMS = [
  "Airbnb",
  "Vrbo",
  "Booking.com",
  "Expedia",
  "AceHost.ca",
];


export const LIST_PROPERTY_TESTIMONIALS: TestimonialItem[] = [
  {
    name: "Saul K.",
    role: "Property Owner",
    text: "AceHost has done a great job managing my Whistler rentals for the past two years. I would recommend them to anyone needing rental management in the Whistler area.",
    date: "38 weeks ago",
  },
  {
    name: "Brad Schwartzberg",
    role: "Guest at Chalet La Forja",
    text: "We stayed at Chalet La Forja in Kadenwood. The property was magnificent, but the around-the-clock service provided by AceHost was even better. There was literally not one single thing that we asked for that they did not provide.",
    date: "35 weeks ago",
  },
  {
    name: "Mike Farquhar",
    role: "Guest at Chalet La Forja",
    text: "What truly made our experience exceptional was the AceHost team. From the moment we booked, Max, Ben, and Emma provided outstanding support. Their communication was prompt, helpful, and always professional.",
    date: "2 weeks ago",
  },
  {
    name: "Clifford Baughn",
    role: "Guest at Chalet La Forja",
    text: "As a retired U.S. Marine, I am not inclined to heap an exorbitant amount of praise on someone for just doing their job, but I must make an exception in the case of Ben and his team (Ben, Max, Marta, Emma and Stevie). From the time we booked until the time we left for home, Ben and his team were there for us. Their communication was outstanding, every question was answered promptly, and every detail was handled professionally. They made us feel like valued guests rather than just another reservation. Chalet La Forja was amazing, the house was spotless, beautifully maintained, and had everything our party of 12 needed for a comfortable stay.",
    date: "6 weeks ago",
  },
  {
    name: "Maryam Sarmadi",
    role: "Guest at Bluffs",
    text: "I was very satisfied with my stay at Bluffs, Luxury 2 Bed Ski in Ski out at Whistler. Since this was my first trip traveling with my three-month-old baby, having a comfortable and stress-free experience meant a lot to me. Everything was extremely clean and exactly as described. The villa was very well equipped, especially the kitchen amenities, and the view was absolutely stunning. Ben was incredibly responsive, and we sincerely hope to stay here again.",
    date: "6 weeks ago",
  },
  {
    name: "Mark Leyser",
    role: "Guest",
    text: "I rarely write reviews but AceHost Whistler deserves one. We were sourcing two homes for an artist and crew coming into town and Ben + Max absolutely nailed it. The level of care here was seriously impressive, late night grocery runs, wine deliveries, chefs, bartenders, airport transfers, and help with bags and logistics the whole way through. Felt way more like having a private concierge team than a rental company.",
    date: "13 weeks ago",
  },
  {
    name: "Paulina",
    role: "Guest at TimberVue",
    text: "Ben is an exceptional host! His attention and hospitality were 10000/10. He helped us with everything from the very beginning and was always quick to respond. The house is an absolute WOW and worth every single penny. It's even more incredible in person. Having a cup of coffee on the terrace was the perfect way to start the day. We would definitely stay here again and highly recommend it!",
    date: "1 day ago",
  },
  {
    name: "Mauricio",
    role: "Guest at The Mountaintop",
    text: "Ben was an outstanding host. His responsiveness was exceptional. We had an unexpected issue with another property we had rented and urgently needed a new place within hours. Ben made it happen seamlessly and accommodated us on very short notice. The house is absolutely perfect, exactly as described. It was impeccably clean, spacious, beautifully designed, and located in a fantastic private area with stunning views. The amenities were excellent, and everything felt brand new and truly luxurious. Although we may have been among the first guests to stay there, the home felt professionally managed and very well prepared, as if it had years of hosting experience. We would definitely stay here again without hesitation. Thank you so much, Ben!",
    date: "February 2026",
  },
  {
    name: "Jody L",
    role: "Property Owner",
    text: "AceHost Whistler vacation rentals aren't just dealing with luxury properties, they are a high-end management team as well. They have been managing our property with high standards, receiving 5-star both owner and guest reviews. As an owner, my rental returns and vacancy rates have been the best ever. Bonus: they use WhatsApp, which is a game changer for clients around the world.",
    date: "May 6, 2025",
  },
];

/** Full FAQ set, rendered in SSR-friendly markup for SEO */
export const LIST_PROPERTY_FAQS: FaqItem[] = [
  {
    question:
      "What makes AceHost different from other Airbnb property management companies in Whistler?",
    answer:
      "We're a Whistler-based team that looks after a hand-picked group of homes, from ski condos to large Kadenwood estates. You deal with people who know your home in person. We review pricing daily, run our own concierge for guests, and take direct bookings on acehost.ca as well as Airbnb, Vrbo, and Booking.com. We're an Airbnb Superhost with a 4.92 rating from more than 1,205 reviews, and a Vrbo Premier Host.",
  },
  {
    question: "How much does Whistler property management cost?",
    answer:
      "Our management fee structure is tailored to each property based on factors like location, size, and amenities. We typically work on a percentage of rental income. Contact us for a personalized rate quote and revenue estimate.",
  },
  {
    question: "What does AceHost's management fee include?",
    answer:
      "Our management fee covers listing optimization, guest communication, scheduling cleanings, managing check-ins, maintenance coordination, and monthly reporting. For high-end homes, we tailor services to include concierge planning, mid-stay housekeeping, and luxury amenity stocking upon request.",
  },
  {
    question: "Which booking platforms do you use?",
    answer:
      "We distribute properties across Airbnb, Vrbo, Booking.com, and AceHost.ca, where guests can check live dates and book direct. Returning guests and luxury travel agents bring us bookings too, so you never depend on one platform.",
  },
  {
    question: "Can owners still use their property?",
    answer:
      "Yes. Depending on your preference, AceHost can adapt to owner calendars on a year-round basis, seasonally, or for select dates. We create a personally curated rental schedule that works for you and your family.",
  },
  {
    question: "How do you price the property?",
    answer:
      "Our team continually adjusts nightly rates based on demand, seasonality, events, booking pace, lead time, and market conditions. We assess competition, amenities, and neighbourhood positioning to maximize both occupancy and revenue.",
  },
  {
    question: "Who handles cleaning and maintenance?",
    answer:
      "AceHost supervises professional housekeeping teams and coordinates maintenance specialists. We inspect properties before guest arrival and after departure, and regularly visit homes to ensure everything is in working order.",
  },
  {
    question: "Do you manage Airbnb listings?",
    answer:
      "Yes. AceHost offers full-service Airbnb property management in Whistler, alongside Vrbo, Booking.com, direct bookings on AceHost.ca, and travel-agent bookings.",
  },
  {
    question: "What areas of Whistler do you manage?",
    answer:
      "We manage luxury vacation rentals across Whistler, including Kadenwood, Blueberry Hill, Whistler Village, the Upper Village and Blackcomb Benchlands, Creekside, Taluswood, and Nicklaus North. Send us your address and we can confirm zoning and fit.",
  },
  {
    question: "How much could my property earn?",
    answer:
      "Rental income depends on location, bedroom count, amenities, seasonality, and presentation. After reviewing your property, we provide a clear revenue estimate and outline how AceHost would market and manage the home.",
  },
  {
    question: "Can I rent my property with AceHost?",
    answer:
      "Yes, if your property is zoned for nightly rentals and meets our quality standards for luxury vacation rentals. We'll help you determine if your property qualifies during our initial consultation.",
  },
  {
    question: "What licences do I need to rent my Whistler home nightly?",
    answer:
      "Your property must be zoned for nightly rentals. You also need a tourist accommodation business licence from the Resort Municipality of Whistler and a B.C. short-term rental registration number, and both numbers must appear on your listings. Rules change, so confirm the current requirements with the municipality and the province. Our zoning and licence guide (acehost.ca/post/can-you-airbnb-your-whistler-home-zoning-licensing-nightly-rental-rules) explains each step.",
  },
  {
    question: "What happens if a guest damages something?",
    answer:
      "We document it, follow up with the guest or booking platform, and arrange the repair or replacement. Bookings made on our website also have a damage deposit held on the guest's card.",
  },
  {
    question:
      "Are AceHost luxury vacation rental homes in Whistler professionally cleaned and maintained?",
    answer:
      "Absolutely. We work with professional cleaning teams and property maintenance specialists to ensure every property is impeccably presented before each guest arrival and properly maintained throughout the year.",
  },
];

