import { createFileRoute } from "@tanstack/react-router";

import { apiGet, apiHandlers } from "@/lib/api-route";
import { Catalog } from "@/lib/api-schemas/booking";
import { BOOKING_ADDONS, DEPOSIT_RATE, HST_RATE, packageData, packageId } from "@/lib/bookingCatalog";

const titles: Record<string, string> = {
  weddings: "Weddings",
  corporate: "Corporate",
  schools: "Schools",
  private: "Private",
  edm: "EDM",
  karaoke: "Karaoke",
  av: "AV Production",
};

export const Route = createFileRoute("/api/public/catalog")({
  server: {
    handlers: apiHandlers(
      apiGet({
        name: "getCatalog",
        summary: "Packages, add-ons and deposit rules: the same ones the website sells.",
        public: true,
        output: Catalog,
        handler: () => ({
          categories: Object.entries(packageData).map(([category, packages]) => ({
            id: category,
            title: titles[category] ?? category,
            packages: packages.map((p) => ({
              id: packageId(category, p.name),
              name: p.name,
              price: p.priceNum,
              description: p.description,
              features: p.features,
              featured: p.featured === true,
            })),
          })),
          addons: BOOKING_ADDONS.map((a) => ({
            id: a.id,
            name: a.name,
            price: a.price,
            description: a.description,
            popular: a.popular,
          })),
          hstRate: HST_RATE,
          depositRate: DEPOSIT_RATE,
          contact: {
            phone: "613-837-4488",
            email: "hersky.ott@gmail.com",
            website: "https://beatmasterdj.ca",
            privacyUrl: "https://beatmasterdj.ca/privacy",
            termsUrl: "https://beatmasterdj.ca/terms",
          },
        }),
      }),
    ),
  },
});
