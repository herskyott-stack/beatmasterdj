import { createFileRoute } from "@tanstack/react-router";
import { blogPosts, postUrl } from "@/lib/blogPosts";

// Feed of every post. Pinterest can publish a Pin from it each time a post goes up,
// so each item carries the tall Pin image.
const xml = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const feed = () => `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:media="http://search.yahoo.com/mrss/" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Beatmaster DJ Blog</title>
    <link>https://beatmasterdj.ca/blog</link>
    <atom:link href="https://beatmasterdj.ca/blog/rss.xml" rel="self" type="application/rss+xml"/>
    <description>Wedding DJ prices and planning for Ottawa and Gatineau, in English and French.</description>
    <language>en-ca</language>
${blogPosts
  .map(
    (p) => `    <item>
      <title>${xml(p.title)}</title>
      <link>${postUrl(p.slug)}</link>
      <guid isPermaLink="true">${postUrl(p.slug)}</guid>
      <pubDate>${new Date(`${p.datePublished}T12:00:00Z`).toUTCString()}</pubDate>
      <description>${xml(p.description)}</description>
      <media:content url="https://beatmasterdj.ca/blog/pin-${p.slug}.jpg" type="image/jpeg" medium="image" width="1000" height="1500"/>
    </item>`,
  )
  .join("\n")}
  </channel>
</rss>
`;

export const Route = createFileRoute("/blog/rss.xml")({
  server: {
    handlers: {
      GET: () =>
        new Response(feed(), {
          headers: {
            "content-type": "application/rss+xml; charset=utf-8",
            "cache-control": "public, max-age=3600",
          },
        }),
    },
  },
});
