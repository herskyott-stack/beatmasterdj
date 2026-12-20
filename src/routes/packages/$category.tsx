import { createFileRoute } from "@tanstack/react-router";
import PackagesPage from "@/pages/PackagesPage";

export const Route = createFileRoute("/packages/$category")({
  head: () => ({
    meta: [
      { title: "DJ Packages & Prices — Beatmaster DJ Ottawa" },
      { name: "description", content: "Wedding DJ packages from $2,034 (Essential, reception only) to $5,650, flat fee with no taxes added, corporate packages, and more — Ottawa's Beatmaster DJ, DJ Hersky. Ceremony coverage starts with Classic." },
    ],
  }),
  component: PackagesPage,
});
