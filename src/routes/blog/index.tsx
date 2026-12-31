import { createFileRoute } from "@tanstack/react-router";
import { BlogIndexView } from "@/components/blog/BlogViews";
import { ogImage } from "@/lib/blogPosts";

const TITLE = "Wedding DJ Blog for Ottawa and Gatineau | Beatmaster DJ";
const DESCRIPTION =
  "Real 2027 wedding DJ prices, bilingual reception planning and what to ask before you book, from Jake Hersky, wedding DJ in Ottawa and Gatineau.";
const URL = "https://beatmasterdj.ca/blog";
const IMAGE = ogImage("blog");

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:url", content: URL },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:image", content: IMAGE },
      { name: "twitter:url", content: URL },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "twitter:image", content: IMAGE },
    ],
    links: [
      { rel: "canonical", href: URL },
      {
        rel: "alternate",
        type: "application/rss+xml",
        title: "Beatmaster DJ Blog",
        href: `${URL}/rss.xml`,
      },
    ],
  }),
  component: BlogIndexView,
});
