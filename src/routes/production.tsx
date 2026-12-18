import { createFileRoute } from "@tanstack/react-router";
import ProductionPage from "@/pages/ProductionPage";

export const Route = createFileRoute("/production")({
  head: () => ({
    meta: [
      { title: "Event Production — Beatmaster DJ Ottawa" },
      { name: "description", content: "Full event production: sound, lighting, staging and DJ services for corporate and large events in Ottawa, from Beatmaster DJ." },
    ],
  }),
  component: ProductionPage,
});
