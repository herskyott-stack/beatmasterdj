import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

import {
  blogPosts,
  getBlogPost,
  packageCoverage,
  postText,
  postUrl,
} from "@/lib/blogPosts";
import { packageData } from "@/lib/bookingCatalog";
import { REVIEW_COUNT } from "@/lib/reviews";

const weddings = packageData["weddings"] ?? [];
const catalogPrices = new Set(weddings.map((p) => p.priceNum));

/** Every dollar amount in the text, English ($2,034) or French (2 034 $). */
const amounts = (text: string) => [
  ...[...text.matchAll(/\$(\d[\d,]*)/g)].map((m) =>
    Number(m[1]?.replace(/,/g, "")),
  ),
  ...[...text.matchAll(/(\d[\d\s\u00a0]*)[\s\u00a0]\$/g)].map((m) =>
    Number(m[1]?.replace(/\D/g, "")),
  ),
];

describe.each(blogPosts.map((p) => [p.slug, p] as const))(
  "blog post %s",
  (slug, post) => {
    const text = postText(post).join("\n");

    it("only quotes catalogue prices, with no tax line and no promo code", () => {
      for (const amount of amounts(text))
        expect(catalogPrices).toContain(amount);
      expect(text).not.toMatch(
        /HST|TVH|plus tax|\+ ?tax|plus taxes|FIRST1[05]|RETURN20|promo/i,
      );
    });

    it("makes no claim Jake hasn't confirmed", () => {
      expect(text).not.toMatch(
        /\d+\s?\+?\s?(years|ans|events|weddings|événements|mariages)\b/i,
      );
      expect(text).not.toMatch(
        /\b(we're|i'm|fully|beatmaster dj is) insured|assurance complète/i,
      );
      for (const [, count] of text.matchAll(
        /(\d+) (?:Google reviews|avis Google)/g,
      ))
        expect(count).toBe(String(REVIEW_COUNT));
    });

    it("sounds like Jake: no dashes, no filler", () => {
      expect(text).not.toMatch(/[—–]/);
      expect(text).not.toMatch(
        /look no further|in today's world|unforgettable|inoubliable|elevate your|dream wedding|mariage de rêve/i,
      );
    });

    it("fits search results and has its images, sitemap line and llms.txt line", () => {
      expect(post.description.length).toBeLessThanOrEqual(160);
      expect(
        blogPosts.filter(
          (p) => p.title === post.title || p.description === post.description,
        ),
      ).toHaveLength(1);
      const files = [
        `og-${slug}`,
        `pin-${slug}`,
        `${post.hero.file}-lg`,
        `${post.hero.file}-sm`,
        ...(post.hero.card ? [post.hero.card] : []),
        ...post.blocks.flatMap((b) =>
          b.type === "photo"
            ? [`${b.photo.file}-lg`, `${b.photo.file}-sm`]
            : [],
        ),
      ];
      for (const file of files)
        expect(existsSync(`public/blog/${file}.jpg`), file).toBe(true);
      expect(readFileSync("public/sitemap.xml", "utf8")).toContain(
        `<loc>${postUrl(slug)}</loc>`,
      );
      expect(readFileSync("public/llms.txt", "utf8")).toContain(postUrl(slug));
    });

    it("links only to pages that exist, and its translation links back", () => {
      const pages = [
        "/packages/weddings",
        "/wedding-dj-ottawa",
        "/dj-mariage-ottawa",
        "/contact",
        ...blogPosts.map((p) => `/blog/${p.slug}`),
      ];
      for (const [, href] of text.matchAll(/\]\(([^)]+)\)/g))
        expect(pages).toContain(href);
      if (post.alternate)
        expect(getBlogPost(post.alternate.slug)?.alternate?.slug).toBe(slug);
    });
  },
);

it("package hours and coverage match the booking catalogue", () => {
  for (const pkg of weddings) {
    const cover = packageCoverage[pkg.name];
    expect(cover, pkg.name).toBeDefined();
    expect(pkg.features[0]).toContain(`${cover?.hours} hours`);
    expect(/no ceremony/.test(cover?.en ?? "")).toBe(
      /no ceremony/.test(pkg.features[0] ?? ""),
    );
  }
});
