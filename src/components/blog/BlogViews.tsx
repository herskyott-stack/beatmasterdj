import { Phone } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "@/lib/router-compat";
import { blogPosts, type BlogPost } from "@/lib/blogPosts";

const dateLabel = (post: BlogPost) =>
  post.lang === "fr" ? "31 décembre 2026 · par Jake Hersky, Beatmaster DJ" : "December 31, 2026 · by Jake Hersky, Beatmaster DJ";

export function BlogIndexView() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="py-20 md:py-28">
        <div className="container mx-auto px-5 max-w-4xl">
          <h1 className="font-display text-4xl md:text-5xl text-foreground">Beatmaster DJ Blog</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Honest guides for planning a wedding in Ottawa and Gatineau — real prices, bilingual planning, and the
            questions to ask before you book. By Jake Hersky (DJ Hersky), owner-operator, 500+ events.
          </p>
          <div className="mt-12 space-y-8">
            {blogPosts.map((post) => (
              <article key={post.slug} className="border-b border-border pb-8">
                <p className="text-sm text-muted-foreground">{dateLabel(post)} · {post.readingTime}</p>
                <h2 className="mt-2 font-display text-2xl md:text-3xl text-foreground">
                  <Link to={`/blog/${post.slug}`} className="hover:underline underline-offset-4">{post.title}</Link>
                </h2>
                <p className="mt-3 text-muted-foreground">{post.description}</p>
                <Link to={`/blog/${post.slug}`} className="mt-3 inline-flex min-h-11 items-center font-medium text-foreground underline underline-offset-4">
                  {post.lang === "fr" ? "Lire l'article" : "Read the article"}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export function BlogPostView({ post }: { post: BlogPost }) {
  const fr = post.lang === "fr";
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="py-20 md:py-28">
        <article className="container mx-auto px-5 max-w-3xl">
          <p className="text-sm text-muted-foreground">{dateLabel(post)} · {post.readingTime}</p>
          <h1 className="mt-3 font-display text-4xl md:text-5xl text-foreground">{post.title}</h1>
          {post.intro.map((p, i) => (
            <p key={i} className="mt-5 text-lg leading-relaxed text-foreground/90">{p}</p>
          ))}
          {post.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="mt-10 font-display text-2xl md:text-3xl text-foreground">{section.heading}</h2>
              {section.paragraphs.map((p, i) => (
                <p key={i} className="mt-4 leading-relaxed text-foreground/90">{p}</p>
              ))}
              {section.bullets ? (
                <ul className="mt-4 list-disc space-y-2 pl-6 leading-relaxed text-foreground/90">
                  {section.bullets.map((b) => (
                    <li key={b.slice(0, 40)}>{b}</li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
          {post.alternate ? (
            <p className="mt-10 leading-relaxed">
              <Link to={`/blog/${post.alternate.slug}`} className="underline underline-offset-4 font-medium">{post.alternate.label}</Link>
            </p>
          ) : null}
          <div className="mt-12 rounded-lg border border-border p-6">
            <h2 className="font-display text-2xl text-foreground">{fr ? "Votre date est-elle encore libre?" : "Is your date still open?"}</h2>
            <p className="mt-3 text-muted-foreground">
              {fr
                ? "Beatmaster DJ répond en 24 heures. Un acompte de 50 % réserve votre date."
                : "Beatmaster DJ replies within 24 hours. A 50% deposit holds your date."}
            </p>
            <div className="mt-5 flex flex-wrap gap-4">
              <Link to="/contact" className="inline-flex min-h-11 items-center rounded-md bg-primary px-5 font-medium text-primary-foreground">
                {fr ? "Vérifier ma date" : "Check your date"}
              </Link>
              <Link to={post.landingPath} className="inline-flex min-h-11 items-center rounded-md border border-border px-5 font-medium text-foreground">
                {post.landingLabel}
              </Link>
              <a href="tel:+16138374488" className="inline-flex min-h-11 items-center gap-2 font-medium text-foreground">
                <Phone className="w-4 h-4" aria-hidden="true" /> (613) 837-4488
              </a>
            </div>
          </div>
          <p className="mt-8">
            <Link to="/blog" className="underline underline-offset-4">{fr ? "← Tous les articles" : "← All articles"}</Link>
          </p>
        </article>
      </main>
      <Footer />
    </div>
  );
}
