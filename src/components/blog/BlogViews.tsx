import { Fragment, useState } from "react";
import { Check, Copy, Phone, TriangleAlert } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "@/lib/router-compat";
import { packageData } from "@/lib/bookingCatalog";
import {
  blogPosts,
  dateLabel,
  packageCoverage,
  readingMinutes,
  typeset,
  type Block,
  type BlogPost,
  type Lang,
  type Photo,
} from "@/lib/blogPosts";

const PHONE_HREF = "tel:+16138374488";

const ui = {
  en: {
    short: "Short answer",
    good: "Good answer",
    watch: "Watch out for",
    popular: "Most popular",
    hours: "hours",
    minutes: "min read",
    byline: "By Jake Hersky, Beatmaster DJ",
    switchTo: "Lire en français",
    copy: "Copy the questions",
    copied: "Copied. Paste it in an email.",
    ctaTitle: "Is your date still open?",
    ctaBody: "Send me your date and your venue. I answer within 24 hours.",
    ctaButton: "Check my date",
    ctaPath: "/wedding-dj-ottawa",
    call: "Call 613-837-4488",
    more: "Keep reading",
    all: "All articles",
  },
  fr: {
    short: "Réponse courte",
    good: "Bonne réponse",
    watch: "Méfiez-vous de",
    popular: "Le plus populaire",
    hours: "heures",
    minutes: "min de lecture",
    byline: "Par Jake Hersky, Beatmaster DJ",
    switchTo: "Read this in English",
    copy: "Copier les questions",
    copied: "Copié. Collez-les dans un courriel.",
    ctaTitle: "Votre date est-elle encore libre?",
    ctaBody:
      "Envoyez-moi votre date et votre salle. Je vous réponds d'ici 24 heures.",
    ctaButton: "Vérifier ma date",
    ctaPath: "/dj-mariage-ottawa",
    call: "Appeler le 613-837-4488",
    more: "À lire aussi",
    all: "Tous les articles",
  },
} satisfies Record<Lang, Record<string, string>>;

const frPrice = new Intl.NumberFormat("fr-CA", {
  style: "currency",
  currency: "CAD",
  maximumFractionDigits: 0,
});
const linkCls = "font-medium text-primary underline underline-offset-4";
const bodyCls = "mt-4 leading-relaxed text-foreground/90";

/** **bold** and [link](/path) inside a line of text. */
const Rich = ({ text, lang }: { text: string; lang: Lang }) => (
  <>
    {typeset(text, lang)
      .split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/)
      .map((part, i) => {
        const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
        if (link)
          return (
            <Link key={i} to={link[2] ?? "/"} className={linkCls}>
              {link[1]}
            </Link>
          );
        if (part.startsWith("**"))
          return (
            <strong key={i} className="font-semibold text-foreground">
              {part.slice(2, -2)}
            </strong>
          );
        return <Fragment key={i}>{part}</Fragment>;
      })}
  </>
);

const PostPhoto = ({
  photo,
  eager = false,
  className = "",
}: {
  photo: Photo;
  eager?: boolean;
  className?: string;
}) => (
  <figure className={className}>
    <img
      src={`/blog/${photo.file}-lg.jpg`}
      srcSet={`/blog/${photo.file}-sm.jpg 640w, /blog/${photo.file}-lg.jpg ${photo.width}w`}
      sizes="(min-width: 768px) 672px, 100vw"
      alt={photo.alt}
      width={photo.width}
      height={photo.height}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      {...(eager ? { fetchPriority: "high" as const } : {})}
      className="h-auto w-full rounded-2xl"
    />
    {photo.caption ? (
      <figcaption className="mt-2 text-sm text-muted-foreground">
        {photo.caption}
      </figcaption>
    ) : null}
  </figure>
);

/** Names and prices straight from the booking catalogue, so a post can't drift from the site. */
const Packages = ({ lang }: { lang: Lang }) => (
  <ul className="mt-5 grid gap-3 sm:grid-cols-2">
    {(packageData["weddings"] ?? []).map((pkg) => {
      const cover = packageCoverage[pkg.name];
      return (
        <li
          key={pkg.name}
          className={`rounded-2xl border bg-card p-5 ${pkg.featured ? "border-primary ring-1 ring-primary" : "border-border"}`}
        >
          {pkg.featured ? (
            <p className="mb-1 text-sm font-semibold text-primary">
              {ui[lang].popular}
            </p>
          ) : null}
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="text-lg">{pkg.name}</h3>
            <p className="whitespace-nowrap font-display text-2xl font-semibold text-foreground">
              {lang === "fr" ? frPrice.format(pkg.priceNum) : pkg.price}
            </p>
          </div>
          {cover ? (
            <p className="mt-2 text-sm">
              <span className="font-semibold text-foreground">
                {cover.hours} {ui[lang].hours}.
              </span>{" "}
              {cover[lang]}.
            </p>
          ) : null}
        </li>
      );
    })}
  </ul>
);

const CopyList = ({ text, lang }: { text: string; lang: Lang }) => {
  const [copied, setCopied] = useState(false);
  return (
    <div className="mt-5 rounded-2xl border border-border bg-card p-5">
      <p className="whitespace-pre-line leading-relaxed text-foreground/90">
        {text}
      </p>
      <Button
        type="button"
        variant="outline"
        className="mt-4"
        onClick={() => {
          navigator.clipboard?.writeText(text).then(
            () => setCopied(true),
            () => setCopied(false),
          );
        }}
      >
        {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
        <span aria-live="polite">
          {copied ? ui[lang].copied : ui[lang].copy}
        </span>
      </Button>
    </div>
  );
};

const PostBlock = ({
  block,
  lang,
  number,
}: {
  block: Block;
  lang: Lang;
  number: number;
}) => {
  switch (block.type) {
    case "p":
      return (
        <p className={bodyCls}>
          <Rich text={block.text} lang={lang} />
        </p>
      );
    case "h2":
      return (
        <h2 className="mt-12 text-2xl leading-tight md:text-3xl">
          {typeset(block.text, lang)}
        </h2>
      );
    case "list": {
      const List = block.ordered ? "ol" : "ul";
      return (
        <List
          className={`mt-4 space-y-3 pl-6 leading-relaxed text-foreground/90 marker:font-semibold marker:text-primary ${block.ordered ? "list-decimal" : "list-disc"}`}
        >
          {block.items.map((item) => (
            <li key={item} className="pl-1">
              <Rich text={item} lang={lang} />
            </li>
          ))}
        </List>
      );
    }
    case "packages":
      return <Packages lang={lang} />;
    case "photo":
      return <PostPhoto photo={block.photo} className="mt-8" />;
    case "lines":
      return (
        <ul className="mt-5 space-y-3">
          {block.rows.map((row) => (
            <li
              key={row.moment}
              className="rounded-2xl border border-border bg-card p-5"
            >
              <h3 className="text-sm font-semibold text-primary">
                {row.moment}
              </h3>
              <p lang="en" className="mt-1 text-foreground">
                {row.en}
              </p>
              <p lang="fr-CA" className="mt-1 text-foreground">
                {row.fr}
              </p>
            </li>
          ))}
        </ul>
      );
    case "question":
      return (
        <section className="mt-10 border-t border-border pt-8">
          <h2 className="text-2xl leading-tight md:text-3xl">
            <span className="text-primary">{number}.</span> {block.q}
          </h2>
          <p className="mt-3 leading-relaxed text-foreground/90">{block.why}</p>
          <div className="mt-4 space-y-3">
            <p className="flex gap-3 text-foreground">
              <Check
                className="mt-1 h-5 w-5 shrink-0 text-primary"
                aria-hidden="true"
              />
              <span>
                <strong className="font-semibold">{ui[lang].good}:</strong>{" "}
                {block.good}
              </span>
            </p>
            <p className="flex gap-3">
              <TriangleAlert
                className="mt-1 h-5 w-5 shrink-0 text-destructive"
                aria-hidden="true"
              />
              <span>
                <strong className="font-semibold text-foreground">
                  {ui[lang].watch}:
                </strong>{" "}
                {block.watch}
              </span>
            </p>
          </div>
        </section>
      );
    case "facts":
      return (
        <dl className="mt-5 divide-y divide-border rounded-2xl border border-border bg-card px-5">
          {block.rows.map(([term, detail]) => (
            <div
              key={term}
              className="gap-4 py-4 sm:grid sm:grid-cols-[8.5rem_1fr]"
            >
              <dt className="text-sm font-semibold text-primary">{term}</dt>
              <dd className="text-foreground">{detail}</dd>
            </div>
          ))}
        </dl>
      );
    case "copy":
      return <CopyList text={block.text} lang={lang} />;
  }
};

const Meta = ({ post }: { post: BlogPost }) => (
  <p className="text-sm">
    <time dateTime={post.datePublished}>
      {dateLabel(post.datePublished, post.lang)}
    </time>{" "}
    · {readingMinutes(post)} {ui[post.lang].minutes}
  </p>
);

const PostCard = ({
  post,
  eager = false,
}: {
  post: BlogPost;
  eager?: boolean;
}) => (
  <article
    lang={post.lang === "fr" ? "fr-CA" : "en-CA"}
    className="relative overflow-hidden rounded-2xl border border-border bg-card"
  >
    <img
      src={`/blog/${post.hero.card ?? `${post.hero.file}-sm`}.jpg`}
      alt=""
      width={640}
      height={400}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className="aspect-[8/5] w-full object-cover"
    />
    <div className="p-5">
      <Meta post={post} />
      <h2 className="mt-2 text-xl leading-snug md:text-2xl">
        <Link
          to={`/blog/${post.slug}`}
          className="after:absolute after:inset-0 hover:text-primary"
        >
          {post.title}
        </Link>
      </h2>
      <p className="mt-2">
        <Rich text={post.answer} lang={post.lang} />
      </p>
    </div>
  </article>
);

export function BlogIndexView() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pb-20 pt-24 md:pt-32">
        <div className="container mx-auto max-w-5xl px-5">
          <h1 className="text-[2.25rem] leading-tight md:text-5xl">
            Planning a wedding in Ottawa or Gatineau
          </h1>
          <p className="measure mt-4 text-lg">
            Real prices, straight answers and what to ask before you book a DJ.
            I'm Jake, and I'm the DJ who shows up.
          </p>
          <p lang="fr-CA" className="mt-2">
            Des articles en français aussi.
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {blogPosts.map((post, i) => (
              <PostCard key={post.slug} post={post} eager={i < 2} />
            ))}
          </div>
          <p className="mt-12">
            <Link to="/wedding-dj-ottawa" className={linkCls}>
              Wedding DJ in Ottawa: packages and date check
            </Link>
          </p>
          <p lang="fr-CA" className="mt-3">
            <Link to="/dj-mariage-ottawa" className={linkCls}>
              DJ de mariage à Ottawa : forfaits et disponibilité
            </Link>
          </p>
        </div>
      </main>
      <Footer djOnly />
    </div>
  );
}

export function BlogPostView({ post }: { post: BlogPost }) {
  const t = ui[post.lang];
  let question = 0;
  // Same language first, then the rest. The translation has its own link at the top.
  const more = blogPosts
    .filter((p) => p.slug !== post.slug && p.slug !== post.alternate?.slug)
    .sort((a, b) => Number(b.lang === post.lang) - Number(a.lang === post.lang))
    .slice(0, 2);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main
        lang={post.lang === "fr" ? "fr-CA" : "en-CA"}
        className="pb-20 pt-24 md:pt-32"
      >
        <article className="container mx-auto max-w-2xl px-5">
          <p className="flex flex-wrap items-center gap-x-5">
            <Link
              to="/blog"
              className={`inline-flex min-h-11 items-center ${linkCls}`}
            >
              {t.all}
            </Link>
            {post.alternate ? (
              <Link
                to={`/blog/${post.alternate.slug}`}
                lang={post.alternate.lang === "fr" ? "fr-CA" : "en-CA"}
                className={`inline-flex min-h-11 items-center ${linkCls}`}
              >
                {t.switchTo}
              </Link>
            ) : null}
          </p>
          <h1 className="mt-3 text-[2rem] leading-[1.15] text-balance md:text-5xl">
            {typeset(post.title, post.lang)}
          </h1>
          <p className="mt-4 text-sm font-medium text-foreground">{t.byline}</p>
          <Meta post={post} />
          <PostPhoto photo={post.hero} eager className="mt-6" />
          <div className="mt-6 rounded-2xl bg-secondary p-5">
            <p className="text-sm font-semibold text-foreground">{t.short}</p>
            <p className="mt-1 text-lg leading-relaxed text-foreground">
              <Rich text={post.answer} lang={post.lang} />
            </p>
          </div>
          <div className="mt-6">
            {post.blocks.map((block, i) => (
              <PostBlock
                key={i}
                block={block}
                lang={post.lang}
                number={block.type === "question" ? (question += 1) : 0}
              />
            ))}
          </div>

          <aside className="mt-14 rounded-2xl border border-primary bg-card p-6">
            <h2 className="text-2xl md:text-3xl">{t.ctaTitle}</h2>
            <p className="mt-2">{t.ctaBody}</p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <Button variant="hero" size="lg" asChild>
                <Link to={t.ctaPath}>{t.ctaButton}</Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a href={PHONE_HREF}>
                  <Phone aria-hidden="true" /> {t.call}
                </a>
              </Button>
            </div>
            <p className="mt-5 flex flex-wrap gap-x-5 text-sm">
              <Link
                to="/wedding-dj-ottawa"
                lang="en-CA"
                className={`inline-flex min-h-11 items-center ${linkCls}`}
              >
                Wedding DJ in Ottawa
              </Link>
              <Link
                to="/dj-mariage-ottawa"
                lang="fr-CA"
                className={`inline-flex min-h-11 items-center ${linkCls}`}
              >
                DJ de mariage à Ottawa
              </Link>
              <Link
                to="/contact"
                className={`inline-flex min-h-11 items-center ${linkCls}`}
              >
                Contact
              </Link>
            </p>
          </aside>
        </article>

        <section className="container mx-auto mt-16 max-w-2xl px-5">
          <h2 className="text-2xl md:text-3xl">{t.more}</h2>
          <div className="mt-5 grid gap-6 sm:grid-cols-2">
            {more.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </section>
      </main>
      <Footer djOnly />
    </div>
  );
}
