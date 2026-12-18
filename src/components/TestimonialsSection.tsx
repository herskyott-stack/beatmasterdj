import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import SectionHeader from "@/components/SectionHeader";

// Real reviews from the HERSKY - DJ & AV Google Business Profile.
// 5.0 average, 18 reviews, every single one 5 stars. Wording is verbatim.

const GoogleG = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-label="Google">
    <path fill="#4285F4" d="M23.5 12.3c0-.9-.1-1.5-.3-2.3H12v4.3h6.5c-.1 1.1-.8 2.7-2.4 3.8l3.6 2.8c2.2-2 3.8-5 3.8-8.6z" />
    <path fill="#34A853" d="M12 24c3.2 0 6-1.1 7.9-2.9l-3.8-2.9c-1 .7-2.4 1.2-4.1 1.2-3.1 0-5.8-2.1-6.8-5l-3.6 2.8C3.5 21.4 7.5 24 12 24z" />
    <path fill="#FBBC05" d="M5.2 14.4c-.2-.7-.4-1.5-.4-2.4s.1-1.7.4-2.4L1.4 6.9C.5 8.5 0 10.2 0 12s.5 3.5 1.4 5.1l3.8-2.7z" />
    <path fill="#EA4335" d="M12 4.7c1.8 0 3 .8 3.7 1.4l3.3-3.2C17.9 1.1 15.2 0 12 0 7.5 0 3.5 2.6 1.4 6.9l3.8 2.8c1-2.9 3.7-5 6.8-5z" />
  </svg>
);


export const sydneyReview = {
  name: "Sydney Innis",
  event: "Wedding",
  avatar: "SS",
  quote:
    "We hired DJ Hersky for our wedding this past weekend and he was phenomenal! He kept the energy going on the dance floor all night long and even incorporated live remixes & transitions. He is also very skilled at reading the room & selecting the best songs to keep the energy up! This level of performance is what makes hiring a DJ worth it compared to just making a Spotify playlist yourself! In addition, his lighting equipment was top tier. Even though it was a tented wedding, it felt like I was in a club! He also rushed to help when one of my groomsmen passed out during the ceremony (I had no idea that I would also get on site first aid when I hired him!). I would definitely recommend DJ Hersky for a wedding!!",
};

const testimonials = [
  {
    name: "Brianna Prekob",
    event: "Wedding",
    avatar: "BP",
    quote:
      "We hired Jacob to DJ our wedding last weekend. He did an absolutely amazing job! The dance floor was packed the entire night — our guests are still raving about how great the music was! He took the time to meet with us multiple times before the wedding to make sure he understood exactly what we wanted, and he absolutely nailed it. Everything from the ceremony to the cocktail hour to the reception was perfect. We honestly could not have asked for a better DJ. If you are looking for someone who will make your wedding day unforgettable, look no further!!",
  },
  {
    name: "Matt Brisson",
    event: "Event",
    avatar: "MB",
    quote:
      "Hersky is one of the most knowledgeable and hardest working DJs in the game. Highly recommend!",
  },
  {
    name: "Joseph Kasaji",
    event: "Event",
    avatar: "JK",
    quote: "The team is great to work with. You won't regret it!",
  },
  {
    name: "Jordan White",
    event: "Event",
    avatar: "JW",
    quote:
      "Couldn't have been better, made the night amazing and was extremely easy to work with! Thanks for everything guys will recommend to everyone!",
  },
  {
    name: "Mat Madore",
    event: "Party",
    avatar: "MM",
    quote:
      "Hersky will take care of your party needs no matter the situation! He's very good at what he does.",
  },
  {
    name: "Anthony Cole",
    event: "Event",
    avatar: "AC",
    quote: "Amazing and professional work, would highly recommend!!!",
  },
  {
    name: "Sean Chi",
    event: "Event",
    avatar: "SC",
    quote:
      "Jake is the epitome of a DJ and AV professional. He is such a master at his craft that he literally taught me top to bottom how to run events myself. With a kind and funny demeanor - you should have no doubts for booking Jake for your next event. His years of experience are bar none one of the best in the business!",
  },
  {
    name: "Jazz Chatelain",
    event: "Family Reunion",
    avatar: "JC",
    quote:
      "Jacob Herscovitch DJ Hersky for is a great entertainer. I saw him at Calypso DJing years ago, saw him DJing at Belvedere Venue at my friends wedding. I also saw DJ Hersky at the Red bull festival a few years ago. He knows how to entertain the crowd he certainly did it at our family reunion. I will definitely recommend DJ HERSKY to my friends and clients. Thanks again Jacob Herscovitch...",
  },
  {
    name: "Catherine Trahair",
    event: "Event",
    avatar: "CT",
    quote: "Jacob is very talented and always extremely professional. Highly recommend.",
  },
  {
    name: "Benjamin Allingham",
    event: "Event",
    avatar: "BA",
    quote:
      "One of the hardest working DJs I know. Always putting in the work to make sure the crowd is bouncing and having fun!",
  },
  {
    name: "Jake Martin",
    event: "Event",
    avatar: "JM",
    quote:
      "Hersky is a very talented, skilled and knowledgeable DJ who knows how to keep the dance floor packed! Polite, professional and punctual, he's a sure bet to ensure your event is a success!",
  },
  {
    name: "Trev S.",
    event: "Event",
    avatar: "TS",
    quote: "Great dj!",
  },
  {
    name: "Ivan Hughes",
    event: "Party",
    avatar: "IH",
    quote:
      "Thank you for such a memorable experience. Thanks to Dj Hersky our party was a hit!",
  },
];

// Newest review (Nov 1, 2026), transcribed word-for-word from Google.
const sergiuReview = {
  name: "Sergiu Darida",
  event: "Wedding",
  paragraphs: [
    "ABSOLUTELY UNBELIEVABLE!!! We honestly couldn't have asked for a better DJ! From start to finish, he was absolutely amazing and kept the energy going all night long. He knew exactly how to read the room, maintained the perfect volume throughout the evening, and was always on top of song requests and having the next songs queued up seamlessly. His energy, professionalism, and genuine personality made such a difference to our night.",
    "And just when we thought he couldn't impress us anymore, he pulls out a MINI DRONE and captured some incredible overhead footage of our big group photo and all my groomsmen getting our pictures taken! It was such a cool, unexpected touch and just another example of how much effort he puts into making sure everyone has an unforgettable experience.",
    "He even joined us for our last dance, which made the evening that much more special! He impressed not only us and our guests but even the venue owner and employees who were so impressed that they already want him back ASAP!",
    "An all-around incredible guy, amazing DJ, and someone who truly goes above and beyond to make your night unforgettable. We wouldn't have picked anybody else and would recommend him a million times over. If you're looking for a DJ, look no further! You will not be disappointed! ⭐⭐⭐⭐⭐",
  ],
};

export const GOOGLE_REVIEWS_URL = "https://share.google/6XYmNKt9sWG9diOwt";

type Review = { name: string; event: string; paragraphs: string[] };

const allReviews: Review[] = [
  sergiuReview,
  { name: sydneyReview.name, event: sydneyReview.event, paragraphs: [sydneyReview.quote] },
  ...testimonials.map((t) => ({ name: t.name, event: t.event, paragraphs: [t.quote] })),
];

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
          title="18 five-star reviews. Every single one."
          sub="5.0 on Google from 18 reviews — newest first. Word for word, nothing trimmed."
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
          Plus 3 more 5-star ratings on Google (Roxanne Chatelain, Matfroninja, TJ Taggart).
        </p>
        <div className="mt-6 text-center">
          <Button variant="outline" size="lg" asChild>
            <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer">
              See all 18 reviews on Google
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
