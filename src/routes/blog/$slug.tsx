import { createFileRoute, notFound } from "@tanstack/react-router";
import { BlogPostView } from "@/components/blog/BlogViews";
import { getBlogPost, ogImage, postUrl, type BlogPost } from "@/lib/blogPosts";

const locale = (post: BlogPost) => (post.lang === "fr" ? "fr-CA" : "en-CA");

const jsonLd = (post: BlogPost) => {
  const url = postUrl(post.slug);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#post`,
        headline: post.title,
        description: post.description,
        image: [
          ogImage(post.slug),
          `https://beatmasterdj.ca/blog/${post.hero.file}-lg.jpg`,
        ],
        datePublished: post.datePublished,
        dateModified: post.dateModified,
        inLanguage: locale(post),
        mainEntityOfPage: url,
        author: {
          "@type": "Person",
          name: "Jake Hersky",
          alternateName: "DJ Hersky",
          url: "https://beatmasterdj.ca/about",
          worksFor: { "@id": "https://beatmasterdj.ca/#business" },
        },
        publisher: {
          "@type": "Organization",
          name: "Beatmaster DJ",
          url: "https://beatmasterdj.ca/",
          logo: {
            "@type": "ImageObject",
            url: "https://beatmasterdj.ca/pwa-512x512.png",
          },
        },
        ...(post.alternate
          ? {
              [post.lang === "fr" ? "translationOfWork" : "workTranslation"]: {
                "@id": `${postUrl(post.alternate.slug)}#post`,
              },
            }
          : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Beatmaster DJ",
            item: "https://beatmasterdj.ca/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Blog",
            item: "https://beatmasterdj.ca/blog",
          },
          { "@type": "ListItem", position: 3, name: post.title, item: url },
        ],
      },
    ],
  };
};

const alternates = (post: BlogPost) => {
  if (!post.alternate) return [];
  const urls = {
    [post.lang]: postUrl(post.slug),
    [post.alternate.lang]: postUrl(post.alternate.slug),
  };
  return [
    { rel: "alternate", hrefLang: "en", href: urls["en"] },
    { rel: "alternate", hrefLang: "fr", href: urls["fr"] },
    { rel: "alternate", hrefLang: "x-default", href: urls["en"] },
  ];
};

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = getBlogPost(params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData }) => {
    const post = loaderData?.post;
    if (!post) return { meta: [{ title: "Blog | Beatmaster DJ" }] };
    const url = postUrl(post.slug);
    const image = ogImage(post.slug);
    return {
      meta: [
        { title: `${post.title} | Beatmaster DJ` },
        { name: "description", content: post.description },
        { property: "og:type", content: "article" },
        { property: "og:locale", content: locale(post).replace("-", "_") },
        { property: "og:url", content: url },
        { property: "og:title", content: post.title },
        { property: "og:description", content: post.description },
        { property: "og:image", content: image },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { property: "article:published_time", content: post.datePublished },
        { property: "article:modified_time", content: post.dateModified },
        { name: "twitter:url", content: url },
        { name: "twitter:title", content: post.title },
        { name: "twitter:description", content: post.description },
        { name: "twitter:image", content: image },
      ],
      links: [{ rel: "canonical", href: url }, ...alternates(post)],
      scripts: [
        { type: "application/ld+json", children: JSON.stringify(jsonLd(post)) },
      ],
    };
  },
  component: PostPage,
});

function PostPage() {
  const { post } = Route.useLoaderData();
  return <BlogPostView post={post} />;
}
