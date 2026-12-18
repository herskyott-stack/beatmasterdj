import { createFileRoute } from "@tanstack/react-router";
import PricingGuidePage from "@/pages/PricingGuidePage";

export const Route = createFileRoute("/pricing-guide")({
  head: () => ({
    meta: [
      { title: "Pricing Guide — Beatmaster DJ Ottawa" },
      { name: "description", content: "What does a wedding or event DJ cost in Ottawa? Get the Beatmaster DJ pricing guide with real package prices and what's included." },
    ],
  }),
  component: PricingGuidePage,
});
