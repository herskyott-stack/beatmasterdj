// The bookable catalogue: packages, add-ons and the deposit maths.
// One source for the website's booking pages and the phone app's API, so
// prices can never differ between the two.

export type Package = {
  name: string;
  price: string;
  priceNum: number;
  description: string;
  features: string[];
  featured?: boolean;
};

export const packageData: Record<string, Package[]> = {
  weddings: [
    {
      name: "Essential",
      price: "$2,034",
      priceNum: 2034,
      description: "Reception only — no ceremony coverage",
      features: [
        "4 hours of DJ service (reception only — no ceremony)",
        "Live mixing — never a playlist",
        "Professional sound system",
        "Wireless microphone",
        "Basic lighting package",
        "Music consultation",
        "MC services",
      ],
    },
    {
      name: "Classic",
      price: "$2,825",
      priceNum: 2825,
      description: "The complete wedding — ceremony to last dance",
      features: [
        "6 hours of DJ service",
        "Ceremony music + reception",
        "Live mixing — never a playlist",
        "Premium sound system",
        "2 wireless microphones",
        "Enhanced lighting package",
        "Music consultation",
        "MC services",
        "Custom playlist creation",
      ],
      featured: true,
    },
    {
      name: "Premium",
      price: "$3,955",
      priceNum: 3955,
      description: "Ceremony, cocktail hour and reception, with visuals",
      features: [
        "8 hours of DJ service",
        "Ceremony & cocktail hour + reception",
        "Live mixing — never a playlist",
        "Premium sound system",
        "3 wireless microphones",
        "Professional lighting rig",
        "Logo Pulse VJ visuals included — projector/screen arranged by Jake, your names and visuals on screen, controlled live by the DJ",
        "Unlimited consultations",
        "MC services",
        "Custom playlist creation",
        "Backup equipment & emergency plan",
      ],
    },
    {
      name: "Ultimate",
      price: "$5,650",
      priceNum: 5650,
      description: "The complete luxury experience — full day",
      features: [
        "10 hours of DJ service",
        "Full day coverage, including the ceremony",
        "Live mixing & remixes",
        "Concert-grade sound system",
        "4 wireless microphones",
        "Intelligent lighting system",
        "Logo Pulse VJ visuals included — projector/screen arranged by Jake, your names and visuals on screen, controlled live by the DJ",
        "Cold sparkler fountains",
        "Dry ice low-fog effect",
        "Unlimited consultations",
        "MC services",
        "Custom playlist creation",
        "Backup equipment & emergency plan",
      ],
    },
  ],
  corporate: [
    {
      name: "Starter",
      price: "$2,034",
      priceNum: 2034,
      description: "Ideal for small gatherings",
      features: [
        "4 hours of DJ service",
        "Professional sound system",
        "Background music curation",
        "Basic lighting",
        "Setup & breakdown",
      ],
    },
    {
      name: "Professional",
      price: "$3,164",
      priceNum: 3164,
      description: "Perfect for corporate celebrations",
      features: [
        "6 hours of DJ service",
        "Premium sound system",
        "Custom corporate playlist",
        "Enhanced lighting",
        "Wireless microphones",
        "MC services",
        "Event coordination",
      ],
      featured: true,
    },
    {
      name: "Executive",
      price: "$3,955",
      priceNum: 3955,
      description: "High-end corporate entertainment",
      features: [
        "8 hours of DJ service",
        "Concert-grade sound",
        "Custom branding integration",
        "Professional lighting rig",
        "Multiple microphones",
        "Full MC services",
        "Event coordination",
        "On-site AV run by Jake",
      ],
    },
    {
      name: "Enterprise",
      price: "$5,650",
      priceNum: 5650,
      description: "Large-scale corporate events",
      features: [
        "10+ hours of service",
        "Multi-zone audio system",
        "Full AV integration",
        "Intelligent lighting system",
        "Full AV production by Jake",
        "Event coordination",
        "Brand activation support",
        "Post-event highlights",
      ],
    },
  ],
  schools: [
    {
      name: "Basic",
      price: "$1,356",
      priceNum: 1356,
      description: "School dances & events",
      features: [
        "3 hours of DJ service",
        "Age-appropriate music",
        "Sound system",
        "Basic lighting",
        "Microphone for announcements",
      ],
    },
    {
      name: "Standard",
      price: "$1,808",
      priceNum: 1808,
      description: "Enhanced school events",
      features: [
        "4 hours of DJ service",
        "Age-appropriate music",
        "Premium sound system",
        "Dance floor lighting",
        "Microphone",
        "Interactive games",
      ],
      featured: true,
    },
    {
      name: "Prom Package",
      price: "$2,440.80",
      priceNum: 2440.8,
      description: "Perfect for prom night",
      features: [
        "5 hours of DJ service",
        "Custom prom playlist",
        "Concert sound system",
        "Professional lighting",
        "Fog machine",
        "Photo booth integration",
        "MC services",
      ],
    },
    {
      name: "Homecoming",
      price: "$3,390",
      priceNum: 3390,
      description: "Ultimate homecoming experience",
      features: [
        "6 hours of DJ service",
        "Custom themed playlist",
        "Full sound system",
        "Stadium lighting setup",
        "Multiple effect machines",
        "Dance competitions",
        "MC & crowd engagement",
        "Spirit song mixing",
      ],
    },
  ],
  private: [
    {
      name: "Party Starter",
      price: "$1,695",
      priceNum: 1695,
      description: "Great for birthday parties",
      features: [
        "3 hours of DJ service",
        "Sound system",
        "Basic lighting",
        "Music requests",
        "Setup & breakdown",
      ],
    },
    {
      name: "Celebration",
      price: "$2,034",
      priceNum: 2034,
      description: "Milestone celebrations",
      features: [
        "4 hours of DJ service",
        "Premium sound system",
        "Party lighting package",
        "Wireless microphone",
        "Custom playlist",
        "MC services",
      ],
      featured: true,
    },
    {
      name: "VIP Party",
      price: "$2,825",
      priceNum: 2825,
      description: "Exclusive private events",
      features: [
        "6 hours of DJ service",
        "Concert-grade sound",
        "Professional lighting",
        "Fog/haze machine",
        "Custom playlist",
        "MC & entertainment",
        "Game coordination",
      ],
    },
    {
      name: "Extravaganza",
      price: "$4,520",
      priceNum: 4520,
      description: "Luxury party experience",
      features: [
        "8 hours of DJ service",
        "Multi-room audio",
        "Intelligent lighting",
        "Full effects package",
        "Unlimited music requests",
        "MC & entertainment",
        "Event coordination",
        "Backup equipment",
      ],
    },
  ],
  edm: [
    {
      name: "Club Night",
      price: "$1,695",
      priceNum: 1695,
      description: "Club-style experience",
      features: [
        "4 hours of DJ service",
        "EDM-focused setlist",
        "Club sound system",
        "Basic lighting & lasers",
        "Live mixing",
      ],
    },
    {
      name: "Rave Ready",
      price: "$2,825",
      priceNum: 2825,
      description: "Festival-inspired energy",
      features: [
        "6 hours of DJ service",
        "Full EDM production",
        "Festival sound system",
        "Laser show",
        "LED panels",
        "Live mixing & drops",
        "CO2 jets",
      ],
      featured: true,
    },
    {
      name: "Festival",
      price: "$4,520",
      priceNum: 4520,
      description: "Full festival production",
      features: [
        "8 hours of DJ service",
        "Multi-genre EDM sets",
        "Concert sound system",
        "Full laser array",
        "LED wall panels",
        "Pyrotechnics",
        "Live remixing",
        "Visual effects",
      ],
    },
    {
      name: "Ultra",
      price: "$5,650",
      priceNum: 5650,
      description: "Ultimate EDM experience",
      features: [
        "10+ hours of service",
        "Extended live sets by Jake",
        "Stadium sound system",
        "360° laser experience",
        "Massive LED setup",
        "Full pyro package",
        "Live production",
        "VIP area audio",
        "Recording included",
      ],
    },
  ],
  karaoke: [
    {
      name: "Basic",
      price: "$452",
      priceNum: 452,
      description: "Small gatherings",
      features: [
        "2 hours of karaoke",
        "2 wireless microphones",
        "Lyrics on TV screen",
        "10,000+ song library",
        "Basic sound system",
      ],
    },
    {
      name: "Standard",
      price: "$678",
      priceNum: 678,
      description: "Perfect for parties",
      features: [
        "3 hours of karaoke",
        "2 wireless microphones",
        "Projected lyrics display",
        "15,000+ song library",
        "Premium sound system",
        "Song request queue",
      ],
      featured: true,
    },
    {
      name: "Premium",
      price: "$960.50",
      priceNum: 960.5,
      description: "Enhanced experience",
      features: [
        "4 hours of karaoke",
        "2 wireless microphones",
        "Large screen projection",
        "20,000+ song library",
        "Concert sound system",
        "Stage lighting",
        "Song request queue",
      ],
    },
    {
      name: "Ultimate",
      price: "$1,356",
      priceNum: 1356,
      description: "Full karaoke production",
      features: [
        "5+ hours of karaoke",
        "2 wireless microphones",
        "Dual screen setup",
        "Unlimited song library",
        "Professional sound system",
        "Stage lighting & effects",
        "Song request app",
        "Backup equipment",
      ],
    },
  ],
  // Per-night production, no DJ set. Permanent installs are INSTALL_PACKAGES below.
  av: [
    {
      name: "Glow Night",
      price: "$349",
      priceNum: 349,
      description: "Colour and movement for a small room",
      features: [
        "4 LED pixel bars, wireless DMX",
        "Fog machine",
        "Set to your colours, reacts to the music",
        "Delivered, set up and picked up",
        "Runs on its own all night",
      ],
    },
    {
      name: "Club Lights",
      price: "$649",
      priceNum: 649,
      description: "Your DJ and sound, our light show",
      features: [
        "2 moving heads, 5 pixel bars and laser",
        "Fog machine",
        "Wireless DMX on every fixture",
        "Jake runs the lights live, up to 5 hours",
        "Setup & teardown",
      ],
    },
    {
      name: "Lights and Sound",
      price: "$995",
      priceNum: 995,
      description: "The full room, ready for your DJ or band",
      features: [
        "Everything in Club Lights",
        "2 EV 1200W subs + Mackie tops",
        "2 wireless microphones",
        "Sound tuned to your room",
        "Jake on site, up to 5 hours",
        "Setup & teardown",
      ],
      featured: true,
    },
    {
      name: "Full Takeover",
      price: "$1,495",
      priceNum: 1495,
      description: "Big nights, launches and holidays",
      features: [
        "Everything in Lights and Sound",
        "All 3 EV 1200W subs",
        "Dual fog machines",
        "Your logo and live HERSKY VJ visuals on your screen",
        "Walkthrough before the night",
        "Jake on site, up to 7 hours",
      ],
    },
  ],
};

// Permanent installs: quoted after a walkthrough, never sold through the cart.
// Starting prices only. Keep supplier costs out of this file: the repo is public.
export type InstallPackage = {
  name: string;
  from: string;
  room: string;
  features: string[];
  featured?: boolean;
};

export const INSTALL_PACKAGES: InstallPackage[] = [
  {
    name: "Small Room",
    from: "$6,990",
    room: "Cafés, lounges, salons and small bars",
    features: [
      "4 colour wash lights",
      "Wireless DMX",
      "Touch controller with your scenes saved",
      "Mounting, programming and staff training",
    ],
  },
  {
    name: "Dance Floor",
    from: "$16,900",
    room: "Bars that already have good sound",
    features: [
      "2 moving heads, 4 pixel bars, 4 colour washes",
      "Haze machine",
      "Wireless DMX and touch controller",
      "Scenes for early, peak and last call",
      "Mounting, programming and staff training",
    ],
  },
  {
    name: "Dance Floor + Sound",
    from: "$26,900",
    room: "Bars and small clubs, about 120 people",
    features: [
      "Everything in Dance Floor",
      "2 Mackie 2000W tops",
      "2 EV 1200W subs",
      "Speaker processor, tuned with a limiter",
    ],
    featured: true,
  },
  {
    name: "Full Club",
    from: "$50,500",
    room: "Clubs and event centres, about 250 people",
    features: [
      "4 larger moving heads, 6 pixel bars, 6 colour washes",
      "High-output haze machine",
      "4 Mackie tops and 4 EV 18-inch subs",
      "Wireless DMX, touch controller and speaker processor",
      "Full light show programmed for your room",
    ],
  },
];

// Build-your-own install. Each price is per unit, mounted, wireless and programmed.
// `level` ties an option to the whole-build quality picker; the first match wins.
export type BuildLevel = "budget" | "club" | "pro";
export type BuildOption = { id: string; level: BuildLevel; name: string; note: string; price: number };
export type BuildItem = { id: string; name: string; what: string; max: number; options: BuildOption[] };

/** Controller, wireless transmitter, layout, show programming, lessons and opening night. */
export const BUILD_BASE = 3799;
/** One-time safety kit, added whenever there is a CO₂ jet. */
export const CO2_KIT = 1749;

export const BUILD_ITEMS: BuildItem[] = [
  {
    id: "movers",
    name: "Moving heads",
    what: "Beams and patterns that sweep the room",
    max: 24,
    options: [
      { id: "bd35", level: "budget", name: "Big Dipper 35W spot", note: "Small rooms, low ceilings", price: 389 },
      { id: "bd150", level: "budget", name: "Big Dipper 150W beam", note: "Bright beams on a budget", price: 849 },
      { id: "ch260", level: "club", name: "Chauvet Spot 260X, 75W", note: "Sharper patterns, smoother moves", price: 2249 },
      { id: "ch360", level: "pro", name: "Chauvet Spot 360X, 100W", note: "Brightest, with zoom and two prisms", price: 2949 },
    ],
  },
  {
    id: "pars",
    name: "Par lights",
    what: "Colour on walls, bar and dance floor",
    max: 40,
    options: [
      { id: "bd54", level: "budget", name: "Big Dipper 54W RGB", note: "Basic colours", price: 249 },
      { id: "ch64", level: "club", name: "Chauvet SlimPAR 64 RGBA", note: "Warmer tones, slim body", price: 619 },
      { id: "chq12", level: "pro", name: "Chauvet SlimPAR Q12", note: "Brightest, flicker-free on camera", price: 789 },
    ],
  },
  {
    id: "bars",
    name: "Pixel bars",
    what: "Chases behind the DJ or along a wall",
    max: 24,
    options: [
      { id: "bdbar", level: "budget", name: "Big Dipper 10x15W bar", note: "Big colour for the money", price: 799 },
      { id: "chpix", level: "club", name: "Chauvet COLORband PiX", note: "Every section controlled on its own", price: 1149 },
      { id: "chpixm", level: "pro", name: "Chauvet COLORband PiX-M", note: "Same look, and the bar tilts", price: 1549 },
    ],
  },
  {
    id: "tubes",
    name: "Light tubes",
    what: "Glowing lines on the ceiling or booth",
    max: 40,
    options: [
      { id: "adj360", level: "budget", name: "ADJ Pixel Tube 360", note: "Wired, so no charging", price: 519 },
      { id: "chstick", level: "club", name: "Chauvet Freedom Stick", note: "Wireless. Staff recharge it", price: 579 },
      { id: "chflex", level: "pro", name: "Chauvet Freedom Flex Stick", note: "More pixels, true white. Staff recharge it", price: 1099 },
    ],
  },
  {
    id: "lasers",
    name: "Lasers",
    what: "Aimed above head height",
    max: 8,
    options: [
      { id: "chgreen", level: "budget", name: "Chauvet Scorpion Dual, green", note: "Classic club green", price: 749 },
      { id: "chrgb", level: "club", name: "Chauvet Scorpion Dual, full colour", note: "Matches the rest of the show", price: 1049 },
    ],
  },
  {
    id: "strobes",
    name: "Strobes",
    what: "The hit when the drop lands",
    max: 12,
    options: [
      { id: "chfx", level: "budget", name: "Chauvet Shocker FX", note: "Compact", price: 499 },
      { id: "ch480", level: "club", name: "Chauvet Shocker Panel 480", note: "Fills a dance floor", price: 899 },
      { id: "chpfx", level: "pro", name: "Chauvet Shocker Panel FX", note: "Colour and white in 16 sections", price: 1299 },
    ],
  },
  {
    id: "co2",
    name: "CO₂ cannons",
    what: "Cold white blasts at the push of a button",
    max: 8,
    options: [
      { id: "cfx", level: "budget", name: "CryoFX basic jet", note: "Fixed position", price: 1549 },
      { id: "micro", level: "club", name: "Club Cannon Micro Jet", note: "Small body, made for installs", price: 2399 },
      { id: "projet", level: "pro", name: "Club Cannon Pro Jet", note: "Easy to re-aim and link together", price: 3399 },
    ],
  },
  {
    id: "haze",
    name: "Haze machine",
    what: "Makes beams and lasers show up",
    max: 4,
    options: [
      { id: "h1", level: "budget", name: "Chauvet Hurricane Haze 1DX", note: "Rooms up to about 120 people", price: 799 },
      { id: "h4", level: "pro", name: "Chauvet Hurricane Haze 4D", note: "Bigger rooms", price: 1249 },
    ],
  },
  {
    id: "sound",
    name: "Sound system",
    what: "Tuned to the room, with a limiter",
    max: 1,
    options: [
      { id: "s2", level: "budget", name: "2 Mackie tops, 2 EV 12-inch subs", note: "About 120 people", price: 9949 },
      { id: "s4", level: "pro", name: "4 Mackie tops, 4 EV 18-inch subs", note: "About 250 people", price: 21900 },
    ],
  },
];

/** Extras that come free as the build grows. */
export const BUILD_PERKS = [
  { at: 10000, perk: "A free visit after 3 months to add new looks" },
  { at: 20000, perk: "2 free visits in the first year to add new looks" },
  { at: 35000, perk: "3 months of Fresh Show care, and Jake runs a second night live" },
];

export type Build = Record<string, { count: number; option: string }>;

const LEVELS: BuildLevel[] = ["budget", "club", "pro"];

/** The option for a quality level, or the nearest one below it, or else the cheapest. */
export function optionForLevel(item: BuildItem, level: BuildLevel): BuildOption {
  for (let i = LEVELS.indexOf(level); i >= 0; i--) {
    const hit = item.options.find((o) => o.level === LEVELS[i]);
    if (hit) return hit;
  }
  return item.options[0]!;
}

export function makeBuild(counts: Record<string, number>, level: BuildLevel): Build {
  return Object.fromEntries(
    BUILD_ITEMS.map((i) => [i.id, { count: counts[i.id] ?? 0, option: optionForLevel(i, level).id }]),
  );
}

export function priceBuild(build: Build) {
  const lines = BUILD_ITEMS.flatMap((item) => {
    const pick = build[item.id];
    const option = item.options.find((o) => o.id === pick?.option);
    if (!pick || !option || pick.count < 1) return [];
    const count = Math.min(Math.floor(pick.count), item.max);
    return [{ id: item.id, name: item.name, option: option.name, count, total: count * option.price }];
  });
  const co2Kit = lines.some((l) => l.id === "co2") ? CO2_KIT : 0;
  const total = BUILD_BASE + co2Kit + lines.reduce((sum, l) => sum + l.total, 0);
  return { lines, co2Kit, total };
}

export type CarePlan = { name: string; price: string; features: string[] };

export const CARE_PLANS: CarePlan[] = [
  {
    name: "Check-up",
    price: "$149",
    features: ["A visit every 3 months", "Cleaning, testing and re-aiming", "Phone and video help"],
  },
  {
    name: "Fresh Show",
    price: "$349",
    features: ["A visit every month", "New looks and holiday scenes", "First in line when something breaks"],
  },
  {
    name: "Resident",
    price: "$1,195",
    features: ["Everything in Fresh Show", "Jake runs your lights live 2 nights a month"],
  },
];

export type BookingAddon = {
  id: string;
  name: string;
  price: number;
  priceDisplay: string;
  description: string;
  popular: boolean;
};

export const BOOKING_ADDONS: BookingAddon[] = [
  {
    id: "cold-sparklers",
    name: "Cold Sparklers",
    price: 300,
    priceDisplay: "$300",
    description: "Stunning indoor-safe sparkler fountains for grand entrances, first dances, or finale moments.",
    popular: true,
  },
  {
    id: "photo-booth-basic",
    name: "Photo Booth (No Prints)",
    price: 750,
    priceDisplay: "$750",
    description: "Premium photo booth with props and custom backdrops. Digital copies only.",
    popular: false,
  },
  {
    id: "photo-booth-prints",
    name: "Photo Booth (Unlimited Prints)",
    price: 900,
    priceDisplay: "$900",
    description: "Premium photo booth with props, custom backdrops, and unlimited instant prints for your guests.",
    popular: true,
  },
  {
    id: "extra-hours",
    name: "Extra Hours (x2)",
    price: 400,
    priceDisplay: "$400",
    description: "Extend the party! Add 2 additional hours of DJ service to keep the dance floor going.",
    popular: false,
  },
  {
    id: "karaoke",
    name: "Karaoke Package",
    price: 350,
    priceDisplay: "$350",
    description: "Full karaoke setup with thousands of songs, lyrics display, and wireless microphones.",
    popular: false,
  },
  {
    id: "dry-ice",
    name: "Dry Ice Effects",
    price: 250,
    priceDisplay: "$250",
    description: "Dramatic low-lying fog effects for first dances, entrances, and special moments.",
    popular: true,
  },
];

// Prices are flat fees: no tax is added on top (owner has no tax number).
export const HST_RATE = 0;
export const DEPOSIT_RATE = 0.5;

/** Same id the website cart uses: "weddings-classic", "schools-prom-package". */
export const packageId = (category: string, name: string) =>
  `${category}-${name}`.toLowerCase().replace(/\s/g, "-");

export function findPackage(id: string): { category: string; pkg: Package } | null {
  for (const [category, packages] of Object.entries(packageData)) {
    const pkg = packages.find((p) => packageId(category, p.name) === id);
    if (pkg) return { category, pkg };
  }
  return null;
}

export type BookingTotals = { subtotal: number; hst: number; total: number; deposit: number; balance: number };

/** Flat-fee pricing: no tax added, so total = subtotal (`hst` stays in the shape, always 0); the deposit is 50% of the total, rounded up to the dollar. */
export function bookingTotals(subtotal: number): BookingTotals {
  const hst = Math.round(subtotal * HST_RATE * 100) / 100;
  const total = Math.round((subtotal + hst) * 100) / 100;
  const deposit = Math.ceil(total * DEPOSIT_RATE);
  const balance = Math.round((total - deposit) * 100) / 100;
  return { subtotal, hst, total, deposit, balance };
}
