import { createFileRoute } from "@tanstack/react-router";
import CookiePolicyPage from "@/pages/CookiePolicyPage";

export const Route = createFileRoute("/cookies")({
  head: () => ({
    meta: [
      { title: "Cookie Policy — Beatmaster DJ" },
    ],
  }),
  component: CookiePolicyPage,
});
