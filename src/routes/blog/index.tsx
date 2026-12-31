import { createFileRoute } from "@tanstack/react-router";
import { BlogIndexView } from "@/components/blog/BlogViews";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: "Blog — Beatmaster DJ | Ottawa Wedding DJ Guides, Prices & Planning" },
      {
        name: "description",
        content:
          "Wedding DJ guides for Ottawa and Gatineau from Beatmaster DJ: real 2027 prices, bilingual reception planning, and the 10 questions to ask before you book.",
      },
    ],
    links: [{ rel: "canonical", href: "https://beatmasterdj.ca/blog" }],
  }),
  component: BlogIndexView,
});
