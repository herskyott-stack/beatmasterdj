import { createFileRoute, notFound } from "@tanstack/react-router";
import { BlogPostView } from "@/components/blog/BlogViews";
import { getBlogPost } from "@/lib/blogPosts";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = getBlogPost(params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData }) => {
    const post = loaderData?.post;
    if (!post) return { meta: [{ title: "Blog — Beatmaster DJ" }] };
    const url = `https://beatmasterdj.ca/blog/${post.slug}`;
    const jsonLd = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.description,
      datePublished: post.datePublished,
      inLanguage: post.lang === "fr" ? "fr-CA" : "en-CA",
      mainEntityOfPage: url,
      author: {
        "@type": "Person",
        name: "Jake Hersky",
        alternateName: "DJ Hersky",
        worksFor: { "@type": "Organization", name: "Beatmaster DJ", url: "https://beatmasterdj.ca/" },
      },
      publisher: { "@type": "Organization", name: "Beatmaster DJ", url: "https://beatmasterdj.ca/" },
    };
    return {
      meta: [
        { title: `${post.title} | Beatmaster DJ` },
        { name: "description", content: post.description },
      ],
      links: [
        { rel: "canonical", href: url },
        ...(post.alternate
          ? [
              {
                rel: "alternate",
                hrefLang: post.alternate.lang,
                href: `https://beatmasterdj.ca/blog/${post.alternate.slug}`,
              },
              { rel: "alternate", hrefLang: post.lang, href: url },
            ]
          : []),
      ],
      scripts: [{ type: "application/ld+json", children: JSON.stringify(jsonLd) }],
    };
  },
  component: () => {
    const { post } = Route.useLoaderData();
    return <BlogPostView post={post} />;
  },
});
