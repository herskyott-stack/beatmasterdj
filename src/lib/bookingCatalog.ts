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
      price: "$1,800",
      priceNum: 1800,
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
      price: "$2,800",
      priceNum: 2800,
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
      price: "$3,500",
      priceNum: 3500,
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
      price: "$5,000",
      priceNum: 5000,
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
      price: "$1,200",
      priceNum: 1200,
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
      price: "$1,600",
      priceNum: 1600,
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
      price: "$2,160",
      priceNum: 2160,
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
      price: "$3,000",
      priceNum: 3000,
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
      price: "$1,500",
      priceNum: 1500,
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
      price: "$1,800",
      priceNum: 1800,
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
      price: "$2,500",
      priceNum: 2500,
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
      price: "$4,000",
      priceNum: 4000,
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
      price: "$1,500",
      priceNum: 1500,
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
      price: "$2,500",
      priceNum: 2500,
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
      price: "$4,000",
      priceNum: 4000,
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
      price: "$5,000",
      priceNum: 5000,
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
      price: "$400",
      priceNum: 400,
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
      price: "$600",
      priceNum: 600,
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
      price: "$850",
      priceNum: 850,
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
      price: "$1,200",
      priceNum: 1200,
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
  av: [
    {
      name: "Basic AV",
      price: "$3,625",
      priceNum: 3625,
      description: "Essential AV setup",
      features: [
        "Professional sound system",
        "2 speaker stacks",
        "Wireless microphones",
        "Basic stage lighting",
        "Setup & teardown",
        "On-site AV run by Jake",
      ],
    },
    {
      name: "Standard AV",
      price: "$6,500",
      priceNum: 6500,
      description: "Enhanced production",
      features: [
        "Concert-grade sound",
        "4 speaker stacks + subs",
        "Multiple wireless mics",
        "LED uplighting",
        "Projector & screen",
        "Setup & teardown",
        "On-site AV run by Jake",
        "Backup equipment",
      ],
      featured: true,
    },
    {
      name: "Premium AV",
      price: "$10,750",
      priceNum: 10750,
      description: "Full production package",
      features: [
        "Stadium sound system",
        "Line array speakers",
        "Multiple wireless systems",
        "LED video wall",
        "Intelligent lighting rig",
        "Stage design",
        "Production run by Jake",
        "Backup systems",
      ],
    },
    {
      name: "Enterprise AV",
      price: "$17,250",
      priceNum: 17250,
      description: "Large-scale production",
      features: [
        "Multi-zone audio system",
        "Large LED video walls",
        "Full lighting design",
        "Custom staging",
        "Live video production",
        "Multiple camera setup",
        "Production coordinated by Jake",
        "24/7 support",
        "Complete redundancy",
      ],
    },
  ],
};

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
