import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import SectionHeader from "@/components/SectionHeader";
import { allReviews, EXTRA_RATINGS_NOTE, GOOGLE_REVIEWS_URL, REVIEW_COUNT, sydneyReview, type Review } from "@/lib/reviews";

// Real reviews from the HERSKY - DJ & AV Google Business Profile.
// 5.0 average, every single one 5 stars. The texts and the count live in src/lib/reviews.ts.

const GoogleG = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-label="Google">
    <path fill="#4285F4" d="M23.5 12.3c0-.9-.1-1.5-.3-2.3H12v4.3h6.5c-.1 1.1-.8 2.7-2.4 3.8l3.6 2.8c2.2-2 3.8-5 3.8-8.6z" />
    <path fill="#34A853" d="M12 24c3.2 0 6-1.1 7.9-2.9l-3.8-2.9c-1 .7-2.4 1.2-4.1 1.2-3.1 0-5.8-2.1-6.8-5l-3.6 2.8C3.5 21.4 7.5 24 12 24z" />
    <path fill="#FBBC05" d="M5.2 14.4c-.2-.7-.4-1.5-.4-2.4s.1-1.7.4-2.4L1.4 6.9C.5 8.5 0 10.2 0 12s.5 3.5 1.4 5.1l3.8-2.7z" />
    <path fill="#EA4335" d="M12 4.7c1.8 0 3 .8 3.7 1.4l3.3-3.2C17.9 1.1 15.2 0 12 0 7.5 0 3.5 2.6 1.4 6.9l3.8 2.8c1-2.9 3.7-5 6.8-5z" />
  </svg>
);


export { sydneyReview, GOOGLE_REVIEWS_URL };

const ReviewCard = ({ review, featured }: { review: Review; featured?: boolean }) => {
  const long = review.paragraphs.join(" ").length > 420;
  const body = (
    <div className="space-y-3">
      {review.paragraphs.map((p, i) => (
        <p key={i} className="text-foreground leading-relaxed">{p}</p>
      ))}
    </div>
  );
  return (
    <figure className={`rounded-2xl border bg-card p-6 md:p-7 ${featured ? "border-gold" : "border-border"}`}>
      <div className="flex gap-1 mb-3" aria-label="5 out of 5 stars">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-gold text-gold" aria-hidden="true" />
        ))}
      </div>
      <blockquote>
        {long ? (
          // Expand in place — full verbatim text, never truncated in meaning.
          <details className="group">
            <summary className="list-none cursor-pointer">
              <p className="text-foreground leading-relaxed group-open:hidden">
                {review.paragraphs[0]}
              </p>
              <span className="mt-3 inline-flex min-h-12 items-center font-semibold text-primary underline underline-offset-4 group-open:hidden">
                Read the full review
              </span>
            </summary>
            {body}
          </details>
        ) : (
          body
        )}
      </blockquote>
      <figcaption className="mt-5 flex items-center gap-2 text-sm">
        <GoogleG />
        <span className="font-semibold text-foreground">{review.name}</span>
        <span className="text-muted-foreground">· {review.event} · Google review</span>
      </figcaption>
    </figure>
  );
};

const TestimonialsSection = () => {
  const [first, second, third, ...rest] = allReviews;
  return (
    <section id="reviews" className="py-16 md:py-24 bg-secondary/50">
      <div className="container mx-auto px-5 max-w-5xl">
        <SectionHeader
          eyebrow="Google reviews"
          title={`${REVIEW_COUNT} five-star reviews. Every single one.`}
          sub="5.0 average on Google, from couples, party hosts and fellow DJs."
        />
        <div className="grid gap-5 md:grid-cols-2">
          <div className="md:col-span-2">
            {first && <ReviewCard review={first} featured />}
          </div>
          {second && <ReviewCard review={second} />}
          {third && <ReviewCard review={third} />}
        </div>
        <details className="mt-6 rounded-2xl border border-border bg-card">
          <summary className="cursor-pointer min-h-[52px] flex items-center px-6 font-semibold text-foreground">
            Show {rest.length} more reviews
          </summary>
          <div className="grid gap-4 md:grid-cols-2 p-4 md:p-6 pt-0">
            {rest.map((r) => (
              <ReviewCard key={r.name} review={r} />
            ))}
          </div>
        </details>
        <p className="mt-6 text-center">
          {EXTRA_RATINGS_NOTE}
        </p>
        <div className="mt-6 text-center">
          <Button variant="outline" size="lg" asChild>
            <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer">
              See all {REVIEW_COUNT} reviews on Google
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
