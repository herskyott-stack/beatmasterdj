// Full contest package catalog — mirrors PackagesPage.tsx so contestants can pick from every offering.
export type ContestPackage = {
  id: string;
  category: string;
  categoryLabel: string;
  name: string;
  price: number;
  blurb: string;
};

export const CONTEST_PACKAGES: ContestPackage[] = [
  // Weddings
  { id: "weddings-essential",   category: "weddings",  categoryLabel: "Weddings",     name: "Essential",     price: 2034, blurb: "Intimate ceremonies · 4 hrs" },
  { id: "weddings-classic",     category: "weddings",  categoryLabel: "Weddings",     name: "Classic",       price: 2825, blurb: "Most popular · 6 hrs" },
  { id: "weddings-premium",     category: "weddings",  categoryLabel: "Weddings",     name: "Premium",       price: 3955, blurb: "Full-day · uplighting" },
  { id: "weddings-ultimate",    category: "weddings",  categoryLabel: "Weddings",     name: "Ultimate",      price: 5650, blurb: "Luxury · 10 hrs · live remixes" },
  // Corporate
  { id: "corporate-starter",    category: "corporate", categoryLabel: "Corporate",    name: "Starter",       price: 2034, blurb: "Small gatherings · 4 hrs" },
  { id: "corporate-professional", category: "corporate", categoryLabel: "Corporate", name: "Professional",  price: 3164, blurb: "Corporate celebrations · 6 hrs" },
  { id: "corporate-executive",  category: "corporate", categoryLabel: "Corporate",    name: "Executive",     price: 3955, blurb: "High-end · 8 hrs" },
  { id: "corporate-enterprise", category: "corporate", categoryLabel: "Corporate",    name: "Enterprise",    price: 5650, blurb: "Large-scale · full AV" },
  // Schools
  { id: "schools-basic",        category: "schools",   categoryLabel: "Schools",      name: "Basic",         price: 1356, blurb: "Dances · assemblies · 3 hrs" },
  { id: "schools-standard",     category: "schools",   categoryLabel: "Schools",      name: "Standard",      price: 1808, blurb: "Enhanced school events · 4 hrs" },
  { id: "schools-prom",         category: "schools",   categoryLabel: "Schools",      name: "Prom Package",  price: 2440.8, blurb: "Prom night · 5 hrs" },
  { id: "schools-homecoming",   category: "schools",   categoryLabel: "Schools",      name: "Homecoming",    price: 3390, blurb: "Ultimate homecoming · 6 hrs" },
  // Private
  { id: "private-party",        category: "private",   categoryLabel: "Private",      name: "Party Starter", price: 1695, blurb: "Birthdays · 3 hrs" },
  { id: "private-celebration",  category: "private",   categoryLabel: "Private",      name: "Celebration",   price: 2034, blurb: "Milestones · 4 hrs" },
  { id: "private-vip",          category: "private",   categoryLabel: "Private",      name: "VIP Party",     price: 2825, blurb: "Exclusive · 6 hrs" },
  { id: "private-extravaganza", category: "private",   categoryLabel: "Private",      name: "Extravaganza",  price: 4520, blurb: "Luxury · 8 hrs" },
  // EDM
  { id: "edm-club",             category: "edm",       categoryLabel: "EDM",          name: "Club Night",    price: 1695, blurb: "Club-style · 4 hrs" },
  { id: "edm-rave",             category: "edm",       categoryLabel: "EDM",          name: "Rave Ready",    price: 2825, blurb: "Festival energy · 6 hrs" },
  { id: "edm-festival",         category: "edm",       categoryLabel: "EDM",          name: "Festival",      price: 4520, blurb: "Full production · 8 hrs" },
  { id: "edm-ultra",            category: "edm",       categoryLabel: "EDM",          name: "Ultra",         price: 5650, blurb: "Stadium-grade · 10 hrs" },
  // Karaoke
  { id: "karaoke-basic",        category: "karaoke",   categoryLabel: "Karaoke",      name: "Basic",         price: 452,  blurb: "Small gatherings · 2 hrs" },
  { id: "karaoke-standard",     category: "karaoke",   categoryLabel: "Karaoke",      name: "Standard",      price: 678,  blurb: "Parties · 3 hrs" },
  { id: "karaoke-premium",      category: "karaoke",   categoryLabel: "Karaoke",      name: "Premium",       price: 960.5, blurb: "Enhanced · 4 hrs" },
  { id: "karaoke-ultimate",     category: "karaoke",   categoryLabel: "Karaoke",      name: "Ultimate",      price: 1356, blurb: "Full production · 5 hrs" },
  // AV
  { id: "av-lights-and-sound",  category: "av",        categoryLabel: "AV & Lighting", name: "Lights and Sound", price: 995, blurb: "Full light show and sound for one night" },
];

export const getPackageById = (id: string) =>
  CONTEST_PACKAGES.find((p) => p.id === id);
