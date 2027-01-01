/** Dishes and drinks for the "What to Order in Whistler" post. Checked against each menu January 1, 2027. */

export interface OrderPick {
  dish: string;
  note: string;
  /** One of our all-time favourites, shown with a star. */
  favourite?: boolean;
}

export interface OrderSpot {
  name: string;
  /** Style and area, shown under the name. */
  type: string;
  url: string;
  intro: string;
  picks: readonly OrderPick[];
}

export const DINNER_SPOTS: readonly OrderSpot[] = [
  {
    name: "Il Caminetto",
    type: "Italian · Whistler Village",
    url: "https://ilcaminetto.ca/food/",
    intro: "If we could only send you to one place for starters, it's this one. Order all three and share.",
    picks: [
      {
        dish: "Beef carpaccio",
        favourite: true,
        note: "Seared tenderloin with pickled mushrooms, egg yolk, arugula and sourdough crostini. A must, every time.",
      },
      {
        dish: "Burrata",
        favourite: true,
        note: "Creamy Pugliese burrata with pesto and olive and cherry tomato focaccia. Save some bread for the plate.",
      },
      {
        dish: "Lobster pasta",
        favourite: true,
        note: "We fell for it as a linguine. This winter it's a lobster and saffron spaghettoni with lemon, cream and Calabrian chili.",
      },
    ],
  },
  {
    name: "Wild Blue",
    type: "Seafood and cocktails · Whistler Village",
    url: "https://www.wildbluerestaurant.com/",
    intro: "Get there early and start at the bar. The drinks here are as good as the seafood.",
    picks: [
      {
        dish: "Hamachi crudo",
        favourite: true,
        note: "Fennel, shiso, red onion and ponzu. Light, bright and gone in about a minute.",
      },
      {
        dish: "Negroni Pinoli",
        favourite: true,
        note: "A negroni infused with toasted pine nuts. It was enRoute magazine's cocktail of the year in 2023.",
      },
      {
        dish: "Rikuyo Sour",
        favourite: true,
        note: "Toki whisky, yuzu, honeyed Cointreau and egg white. Silky, tart and far too easy to drink.",
      },
      {
        dish: "Linguine vongole",
        note: "B.C. geoduck and manila clams with basil and chilies, if you're staying for dinner.",
      },
    ],
  },
  {
    name: "Bearfoot Bistro",
    type: "Fine dining and champagne bar · Whistler Village",
    url: "https://bearfootbistro.com/menu/",
    intro: "Honestly, anything on this menu is amazing. But don't skip these.",
    picks: [
      {
        dish: "Lobster roll",
        favourite: true,
        note: "Listed as the lobster and shrimp roll, on a brioche bun, under shellfish and caviar. Perfect at the bar.",
      },
      {
        dish: "A Clover Club",
        favourite: true,
        note: "Gin, raspberry, lemon and a cloud of egg white. It isn't always on the menu, so just ask.",
      },
      {
        dish: "Nitro ice cream",
        note: "Made at your table with liquid nitrogen, then you build your own sundae. Minimum two people.",
      },
    ],
  },
  {
    name: "Araxi",
    type: "Farm to table and oysters · Village Square",
    url: "https://araxi.com/",
    intro: "A Whistler classic with two personalities: a big night out at dinner, and a very good deal at après.",
    picks: [
      {
        dish: "Oysters at après",
        note: "Six fresh-shucked oysters for $20 on the winter après menu.",
      },
      {
        dish: "Après fondue",
        note: "Gruyère and Emmentaler with toasted house bread, 2:30 to 4:30 pm in the bar, lounge and patio.",
      },
      {
        dish: "Miso sablefish",
        note: "B.C. sablefish with shiitake and a lemongrass ginger broth. The dinner order if you love fish.",
      },
    ],
  },
  {
    name: "Rimrock Café",
    type: "Seafood and game · Creekside",
    url: "https://www.rimrockcafe.com/menu",
    intro: "Fireplaces, old-school service and a menu that regulars know by heart.",
    picks: [
      {
        dish: "Baked oysters Rimrock",
        note: "Lobster béchamel, smoked salmon and Gruyère. The gateway oyster, if anyone at the table is nervous.",
      },
      {
        dish: "Mixed grill",
        note: "Filet mignon, a lamb chop and venison striploin, for anyone who can't decide.",
      },
      {
        dish: "Sticky toffee pudding",
        note: "Warm date pudding, hot toffee sauce, vanilla ice cream. No sharing required.",
      },
    ],
  },
  {
    name: "Hy's Steakhouse",
    type: "Classic steakhouse · Whistler Village",
    url: "https://www.hyssteakhouse.com/menus/whistler",
    intro: "Dark wood, cold martinis and a little theatre beside your table.",
    picks: [
      {
        dish: "Cheese toast for two",
        note: "On the Hy's menu since 1955. Two people, one plate, no regrets.",
      },
      {
        dish: "Caesar salad",
        note: "Prepared in the dining room, the way a Caesar should be.",
      },
      {
        dish: "Steak Neptune",
        note: "New York or filet with asparagus, Dungeness crab and hollandaise.",
      },
      {
        dish: "Bananas Foster",
        note: "Flambéed tableside with dark rum. Have your phone ready.",
      },
    ],
  },
  {
    name: "Red Door Bistro",
    type: "French bistro · Creekside",
    url: "https://www.reddoorbistro.ca/menu",
    intro: "Small room, loyal locals. Book well ahead.",
    picks: [
      {
        dish: "Duck confit spring rolls",
        note: "Crispy pastry, confit duck and mushroom, with a red currant sauce.",
      },
      {
        dish: "Braised short ribs",
        note: "Slow-cooked in red wine with a potato pavé. Exactly what you want after a cold day.",
      },
      {
        dish: "Maple crème brûlée",
        note: "As Canadian as dessert gets.",
      },
    ],
  },
  {
    name: "Lorette Brasserie",
    type: "French and Québécois · Village North",
    url: "https://lorettebrasserie.com/menu/",
    intro: "A newer French room that has quickly become one to watch. Come for happy hour, stay for dinner.",
    picks: [
      {
        dish: "Beef tartare and bone marrow",
        note: "Add the luge shot, which you sip through the empty bone. Yes, really.",
      },
      {
        dish: "Happy hour oysters",
        note: "Half price from 4 to 5 pm daily, with two-sip martinis for $5.",
      },
      {
        dish: "Steak frites",
        note: "A 10 oz striploin with peppercorn sauce. Simple and right.",
      },
    ],
  },
  {
    name: "Run Rabbit",
    type: "Pacific Northwest meets Vietnam · Pan Pacific Village Centre",
    url: "https://www.runrabbitrestaurant.com/eat",
    intro: "The new kid, open since November 2026, with the best dish names in town.",
    picks: [
      {
        dish: "Duck, Duck, Pop",
        note: "Duck fat popcorn with duck crackling and chili salt. The bar snack you'll text people about.",
      },
      {
        dish: "Hidden Tiger",
        note: "Wagyu carpaccio with herbs and lime on grilled rice paper.",
      },
      {
        dish: "CAP",
        note: "Seared prime ribeye cap with a pho demi-glace.",
      },
    ],
  },
  {
    name: "Alta Bistro",
    type: "Seasonal bistro · Whistler Village",
    url: "https://www.altabistro.com/dinner-menu",
    intro: "A cozy spot for people who read menus for fun.",
    picks: [
      {
        dish: "Elk tartare",
        note: "With chili oil, foie gras parfait, hascap berries and crispy capers.",
      },
      {
        dish: "Alta bacon cheeseburger",
        note: "Dry-aged beef, bacon jam, Taleggio and gochujang mayo. A burger that earned its place on a bistro menu.",
      },
    ],
  },
];

export const BAR_SPOTS: readonly OrderSpot[] = [
  {
    name: "Bar Oso",
    type: "Spanish tapas and cocktails · Village Square",
    url: "https://baroso.ca/",
    intro: "No reservations, open from 3 pm, and worth the wait for a bar stool.",
    picks: [
      {
        dish: "Café con Crema",
        favourite: true,
        note: "Scotch, crème de cacao, Averna, espresso and cream. Dessert, coffee and a nightcap in one glass.",
      },
      {
        dish: "Smoke and Mirrors",
        favourite: true,
        note: "Tequila, mezcal, Campari, vermouth, shishito and cacao. Smoky, bitter and to die for.",
      },
      {
        dish: "Lamb albondigas and patatas bravas",
        note: "Slow-cooked meatballs in red pepper sauce, plus crispy Pemberton potatoes, to keep the cocktails company.",
      },
    ],
  },
  {
    name: "The Mallard Lounge",
    type: "Fireside lounge · Fairmont Chateau Whistler",
    url: "https://www.fairmont.com/en/hotels/whistler/fairmont-chateau-whistler/dining/mallard-lounge.html",
    intro: "Big fireplace, big chairs and a proper après in the Upper Village.",
    picks: [
      {
        dish: "Prime rib sandwich",
        favourite: true,
        note: "Slow-roasted beef, caramelized onions, melted cheese and horseradish mayo on ciabatta, with jus and fries.",
      },
      {
        dish: "Sticky date pudding",
        note: "With bourbon toffee sauce, best eaten as close to the fire as possible.",
      },
    ],
  },
  {
    name: "Longhorn Saloon",
    type: "Après patio · base of Whistler Mountain",
    url: "https://gibbonswhistler.com/venue/longhorn-saloon-grill/menus/",
    intro: "The loudest patio in town. Stand in the splash zone only if you mean it.",
    picks: [
      {
        dish: "A champagne gun",
        favourite: true,
        note: "A gold gun loaded with bubbly. Yes, you spray it. Ask your server for a champagne shower.",
      },
      {
        dish: "The Legendary Bulldog",
        note: "A frozen lime margarita with a bottle of cerveza tipped upside down in it.",
      },
      {
        dish: "Birria beef dip",
        note: "Slow-cooked beef, melted cheese and crispy onions, with jus for dunking. Your future self will thank you.",
      },
    ],
  },
  {
    name: "Black's Pub",
    type: "Pub · base of Whistler Mountain",
    url: "https://gibbonswhistler.com/venue/blacks-pub/menus/",
    intro: "Easygoing, family friendly and right by the lifts.",
    picks: [
      {
        dish: "Triple Black's Diamond Burger",
        note: "Three patties, bacon, double cheddar and secret sauce. For experts only.",
      },
      {
        dish: "Rosemary garlic truffle fries",
        note: "With Parmesan and garlic aioli, because you've earned them.",
      },
    ],
  },
];

export const CAFE_SPOTS: readonly OrderSpot[] = [
  {
    name: "Provisions",
    type: "Café · Village Square",
    url: "https://provisionscafe.com/menu/#whistler",
    intro: "Breakfast runs from 7:30 am to noon. Set an alarm.",
    picks: [
      {
        dish: "The Provisions egg sandwich",
        favourite: true,
        note: "Crispy poached egg, tomato, avocado and smoked cheddar on a seeded milk bun. To die for.",
      },
      {
        dish: "Twice-baked almond croissant",
        note: "Flaky, sticky and best eaten before you reach the door.",
      },
      {
        dish: "Maple latte",
        note: "When in Canada.",
      },
    ],
  },
  {
    name: "Rockit Coffee",
    type: "Coffee · Creekside",
    url: "https://www.rockitcoffee.ca/",
    intro: "Our pick for the best cup in town, steps from the Creekside Gondola.",
    picks: [
      {
        dish: "A cortado and a Rockit Muffin",
        note: "The muffin is packed with back bacon, spicy eggs and aged cheddar.",
      },
      {
        dish: "Belgian hot chocolate",
        note: "Real melted chocolate with a roasted homemade marshmallow.",
      },
    ],
  },
  {
    name: "Purebread",
    type: "Bakery · Whistler Village and Function Junction",
    url: "https://www.purebread.ca/",
    intro: "The case changes daily, so go early and point at things.",
    picks: [
      {
        dish: "Any scone that's still warm",
        note: "Then add whatever looks biggest. That's the whole strategy.",
      },
    ],
  },
  {
    name: "Peaked Pies",
    type: "Aussie pies · Main Street",
    url: "https://www.peakedpies.com/lunch-dinner/",
    intro: "Fast, hot and very filling.",
    picks: [
      {
        dish: "Steak, bacon and cheese pie",
        note: "Ask for it “peaked,” which means mashed potato, mushy peas and gravy stacked on top.",
      },
    ],
  },
];

export const CASUAL_SPOTS: readonly OrderSpot[] = [
  {
    name: "Sushi Village",
    type: "Japanese · Whistler Village",
    url: "https://sushivillage.com/menu/",
    intro: "A Whistler rite of passage since 1985.",
    picks: [
      {
        dish: "Strawberry sake margaritas",
        note: "By the jug, which serves four. They call them world famous, and nobody argues.",
      },
      {
        dish: "KFC Roll",
        note: "Crispy fried chicken and spicy mayo wrapped in avocado. Not traditional. Not sorry.",
      },
      {
        dish: "Not So Secret Roll",
        note: "Tuna, mango and cilantro with chili oil. Shhh.",
      },
    ],
  },
  {
    name: "Barn Nork",
    type: "Thai street food · Riverside campground",
    url: "https://www.barnnork.com/menu",
    intro: "If you like Thai food, this is the one. Perfect for a night in at the chalet.",
    picks: [
      {
        dish: "Drunken noodles",
        note: "Fat fresh noodles with prawns, squid, Thai basil and green peppercorns.",
      },
      {
        dish: "Beef massaman curry",
        note: "Braised beef, Pemberton potatoes and peanuts. Order rice on the side.",
      },
      {
        dish: "Crispy chive cakes",
        note: "Nine little squares with sweet and spicy soy. Order more than you think you need.",
      },
    ],
  },
  {
    name: "Creekbread",
    type: "Wood-fired pizza · Creekside",
    url: "https://creekbread.com/menu",
    intro: "Great with kids, and even better with leftovers.",
    picks: [
      {
        dish: "Pemberton Potato Pie",
        note: "Rosemary cream sauce, local potatoes, roasted garlic and spinach. Locals add bacon.",
      },
      {
        dish: "Mopsy's Kalua Pork",
        note: "Mango BBQ sauce, pulled pork, pineapple and goat cheese. Trust it.",
      },
    ],
  },
];

export const MOUNTAIN_SPOTS: readonly OrderSpot[] = [
  {
    name: "Crystal Hut",
    type: "Top of Crystal Ridge Express · Blackcomb",
    url: "https://www.whistlerblackcomb.com/explore-the-resort/the-village/dining/crystal-hut.aspx",
    intro: "A little log hut with a big reputation, open daily until April 18, 2027.",
    picks: [
      {
        dish: "The waffle",
        note: "Handmade, buttermilk and world famous. Add a hot chocolate and call it lunch.",
      },
    ],
  },
  {
    name: "Chic Pea",
    type: "Family Zone · Whistler Mountain",
    url: "https://www.whistlerblackcomb.com/explore-the-resort/the-village/dining/chic-pea.aspx",
    intro: "Whistler Mountain's answer to the waffle, also open daily until April 18, 2027.",
    picks: [
      {
        dish: "A cinnamon bun",
        note: "Soft, warm and sticky. Gloves off first.",
      },
    ],
  },
];

export const ALL_SPOTS: readonly OrderSpot[] = [
  ...DINNER_SPOTS,
  ...BAR_SPOTS,
  ...CAFE_SPOTS,
  ...CASUAL_SPOTS,
  ...MOUNTAIN_SPOTS,
];
