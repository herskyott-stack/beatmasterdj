import { REVIEW_COUNT } from "@/lib/reviews";

// Beatmaster DJ local business + wedding packages (for search & AI).
// Rendered as JSON-LD in the head() of src/routes/__root.tsx.
export const businessStructuredData = {
  "@context": "https://schema.org",
  "@type": "EntertainmentBusiness",
  "@id": "https://beatmasterdj.ca/#business",
  "name": "Beatmaster DJ",
  "url": "https://beatmasterdj.ca/",
  "description": "Beatmaster DJ is an Ottawa wedding and event DJ service run by Jake Hersky (DJ Hersky) — the same DJ at every event, never a substitute. Weddings first — bilingual EN/FR MC, live mixing at every package — plus corporate events, private parties and school functions across Ottawa and Gatineau, with professional sound and lighting included. 500+ events, 15+ years of experience.",
  "telephone": "+1-613-837-4488",
  "email": "hersky.ott@gmail.com",
  "priceRange": "CA$1,356 - CA$5,650",
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "5.0",
    "reviewCount": String(REVIEW_COUNT)
  },
  "currenciesAccepted": "CAD",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Ottawa",
    "addressRegion": "ON",
    "addressCountry": "CA"
  },
  "areaServed": [
    {
      "@type": "City",
      "name": "Ottawa"
    },
    {
      "@type": "City",
      "name": "Gatineau"
    }
  ],
  "founder": {
    "@type": "Person",
    "name": "Jake Hersky",
    "alternateName": "DJ Hersky",
    "jobTitle": "DJ"
  },
  "sameAs": [
    "https://hersky.info/dj",
    "https://www.instagram.com/beatmasterdj.ca/",
    "https://soundcloud.com/djhersky"
  ],
  "potentialAction": {
    "@type": "ReserveAction",
    "target": "https://beatmasterdj.ca/book",
    "name": "Book Beatmaster DJ"
  },
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Beatmaster DJ Wedding Packages",
    "description": "Wedding DJ packages in Ottawa, Ontario. All prices in Canadian dollars (CAD). Every price is a flat fee — no taxes or extra fees are added on top. A 50% deposit holds the date; the balance is due 7 days before the event.",
    "itemListElement": [
      {
        "@type": "Offer",
        "name": "Essential Wedding Package (4 hours)",
        "description": "4 hours of DJ service, reception only — ceremony coverage is NOT included in this package.",
        "price": "2034",
        "priceCurrency": "CAD",
        "itemOffered": {
          "@type": "Service",
          "name": "Wedding DJ — Essential (4 hours, reception only)"
        }
      },
      {
        "@type": "Offer",
        "name": "Classic Wedding Package (6 hours)",
        "description": "6 hours of DJ service including ceremony coverage. Most popular package.",
        "price": "2825",
        "priceCurrency": "CAD",
        "itemOffered": {
          "@type": "Service",
          "name": "Wedding DJ — Classic (6 hours, ceremony included)"
        }
      },
      {
        "@type": "Offer",
        "name": "Premium Wedding Package (8 hours)",
        "description": "8 hours of DJ service including ceremony and cocktail hour coverage.",
        "price": "3955",
        "priceCurrency": "CAD",
        "itemOffered": {
          "@type": "Service",
          "name": "Wedding DJ — Premium (8 hours, ceremony + cocktail hour)"
        }
      },
      {
        "@type": "Offer",
        "name": "Ultimate Wedding Package (10 hours)",
        "description": "10 hours of DJ service — full-day coverage including the ceremony.",
        "price": "5650",
        "priceCurrency": "CAD",
        "itemOffered": {
          "@type": "Service",
          "name": "Wedding DJ — Ultimate (10 hours, full day including ceremony)"
        }
      }
    ]
  }
};
