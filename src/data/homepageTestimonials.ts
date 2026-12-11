export interface TestimonialItem {
  name: string;
  role: string;
  text: string;
  date?: string;
  /** ISO date so "2 weeks ago" stays accurate. */
  publishedAt?: string;
}

export const HOMEPAGE_TESTIMONIALS: TestimonialItem[] = [
  {
    name: "Mike Farquhar",
    role: "Guest",
    text: "We recently stayed at Chalet La Forja in Kadenwood with a group of 16 (12 adults and 4 kids), and while the house itself was absolutely incredible, what truly made our experience exceptional was the AceHost team. From the moment we booked, Max, Ben, and Emma provided outstanding support. They helped us plan every detail of our trip, including arranging private chef meals, tours, rental vehicles, and other special touches that made the entire stay seamless and stress-free. Their communication was prompt, helpful, and always professional. During our time in Whistler, they checked in regularly and were always available if we needed anything. Even after our trip, the follow-up and care they showed truly stood out. It's rare to find a property management company so committed to hospitality at this level. I wouldn't hesitate to work with AceHost again, and I'd highly recommend them to anyone looking for a smooth and elevated travel experience.",
    publishedAt: "2026-11-27",
  },
  {
    name: "Marissa Charles",
    role: "Guest",
    text: "We had an incredible experience staying at the home! Everything was coordinated perfectly. They got us extra gondola badges and stocked all our groceries and responded very quickly to our requests. I could not recommend the company and the house more highly!",
    publishedAt: "2024-03-20",
  },
  {
    name: "Tyler Bacon",
    role: "Guest",
    text: "Great hosts! And the house was spectacular!",
    publishedAt: "2026-10-09",
  },
  {
    name: "Mike Sill",
    role: "Guest",
    text: "Wow, absolutely stunned by the service and property itself. Ben and his team are masterminds at making you feel ultra VIP when you book through him. We arrived at the modern yet traditional feeling compound and were immediately greeted by their team who helped us unload everything and get settled. Every room was sparkling clean and there was nothing we lacked. Ben and his team were constantly a text away if we needed anything. From the hot tub, to the steam room, to the ski boot warming machine… no detail was left out. Couldn't recommend booking here more.",
    publishedAt: "2026-10-09",
  },
  {
    name: "Zain Rasul",
    role: "Guest",
    text: "Had a great stay here, we were able to have a private chef and bartender assist at the home with dinners and drinks, will definitely be back in the future!",
    publishedAt: "2026-01-08",
  },
  {
    name: "Aran Seaman",
    role: "Guest",
    text: "Such a great team to work with. A real dedication to guest satisfaction & wellbeing. Amazing attention to detail. Highly recommend!",
    publishedAt: "2026-03-19",
  },
  {
    name: "Karen Thompson",
    role: "Guest",
    text: "We enjoyed our stay at this beautiful home in Whistler! Our family was well taken care of by Ben and his AceHost team. Ben's professionalism and attention to detail ensured our family could focus on spending time together and not worrying about the many details of a family holiday. Ben made recommendations and reservations to wonderful restaurants, the spa and other interesting places to go. We strongly recommend AceHost to anyone who wants to enjoy a fun holiday with an attentive concierge that can plan an exceptional experience for you.",
    publishedAt: "2025-12-25",
  },
  {
    name: "Isabel Salgar",
    role: "Guest",
    text: "I would not think twice about using this fantastic group. The concierge service is amazing! They literally take care of everything!!! The group is very professional and super diligent. Always available. They helped us with, car rentals, restaurant reservations, meals at the house, literally anything can think of! They even sat a table for us at Apres skiing while we got there! Never experienced such a professional group before and we rent worldwide. Don't miss out on this amazing group at Whistler.",
    publishedAt: "2025-12-11",
  },
  {
    name: "Andres Posada",
    role: "Guest",
    text: "The team is awesome. Went above and beyond to make our stay incredible.",
    publishedAt: "2024-04-10",
  },
  {
    name: "Brad Schwartzberg",
    role: "Guest",
    text: "We just returned from a wonderful family vacation in Whistler. We stayed at Chalet La Forja in Kadenwood. The property was magnificent, but as nice as the property was (and it was fantastic), the 'around-the-clock' service provided by AceHost was even better. There was literally not one single thing that we asked for that they did not provide.",
    publishedAt: "2026-04-09",
  },
  {
    name: "Saul Kahn",
    role: "Property Owner",
    text: "AceHost has done a great job managing my Whistler rentals for the past two years. I would recommend them to anyone needing rental management in the Whistler area.",
    publishedAt: "2026-03-19",
  },
  {
    name: "Courtney Holliday",
    role: "Guest",
    text: "My husband and I recently booked a home in Kadenwood for our friends and family to enjoy a vacation getaway and WOW!!!! The home was absolutely stunning! So cozy and beautiful, with unbelievable views. But, AceHost was the star of the show! We all had such an amazing experience and truly felt like we were in the best of hands.",
    publishedAt: "2026-10-23",
  },
];

export const GOOGLE_REVIEWS_URL = "https://g.co/kgs/EjNxVSa";

/** Google Business Profile rating, as shown on Google (update when it changes). */
export const GOOGLE_RATING = 5.0;
export const GOOGLE_REVIEW_COUNT = 144;
