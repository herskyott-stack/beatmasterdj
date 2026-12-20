import { createFileRoute } from "@tanstack/react-router";
import WeddingLanding from "@/components/landing/WeddingLanding";

export const Route = createFileRoute("/dj-mariage-ottawa")({
  head: () => ({
    meta: [
      { title: "DJ de mariage à Ottawa — Beatmaster DJ | Bilingue, forfaits à prix fixe 2 034 $ à 5 650 $" },
      { name: "description", content: "DJ de mariage à Ottawa et Gatineau : Jake Hersky, animateur bilingue FR/EN, mixage en direct, jamais de remplaçant. Forfaits à prix fixe de 2 034 $ à 5 650 $, un acompte de 50 % réserve votre date." },
    ],
    links: [
      { rel: "canonical", href: "https://beatmasterdj.ca/dj-mariage-ottawa" },
      { rel: "alternate", hrefLang: "en", href: "https://beatmasterdj.ca/wedding-dj-ottawa" },
      { rel: "alternate", hrefLang: "fr", href: "https://beatmasterdj.ca/dj-mariage-ottawa" },
      { rel: "alternate", hrefLang: "x-default", href: "https://beatmasterdj.ca/wedding-dj-ottawa" },
    ],
  }),
  component: () => <WeddingLanding lang="fr" />,
});
