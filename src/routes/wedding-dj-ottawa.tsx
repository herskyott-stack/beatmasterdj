import { createFileRoute } from "@tanstack/react-router";
import WeddingLanding from "@/components/landing/WeddingLanding";

export const Route = createFileRoute("/wedding-dj-ottawa")({
  head: () => ({
    meta: [
      { title: "Wedding DJ Ottawa — Beatmaster DJ | Bilingual, Flat-Fee Packages $2,034–$5,650" },
      { name: "description", content: "Ottawa & Gatineau wedding DJ Jake Hersky — bilingual EN/FR MC, live mixing, never a substitute. Flat-fee wedding packages $2,034–$5,650, 50% deposit holds your date. Check your date today." },
    ],
    links: [
      { rel: "canonical", href: "https://beatmasterdj.ca/wedding-dj-ottawa" },
      { rel: "alternate", hrefLang: "en", href: "https://beatmasterdj.ca/wedding-dj-ottawa" },
      { rel: "alternate", hrefLang: "fr", href: "https://beatmasterdj.ca/dj-mariage-ottawa" },
      { rel: "alternate", hrefLang: "x-default", href: "https://beatmasterdj.ca/wedding-dj-ottawa" },
    ],
  }),
  component: () => <WeddingLanding lang="en" />,
});
