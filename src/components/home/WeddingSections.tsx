import { useEffect, useState } from "react";
import { Link } from "@/lib/router-compat";
import { Check, Minus, Phone, Mail, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import SectionHeader from "@/components/SectionHeader";
import { packageData } from "@/pages/BookingPage";
import { addons } from "@/data/addons";
import { sydneyReview } from "@/components/TestimonialsSection";
import { REVIEW_COUNT } from "@/lib/reviews";

import heroImg from "@/assets/real/weddings/sydney-blake-grand-entrance.jpg";
import jakeImg from "@/assets/real/weddings/wedding-clara-shane.jpg";
import peakImg from "@/assets/real/weddings/sydney-blake-tent-dance.jpg";
import firstDanceImg from "@/assets/real/weddings/sydney-blake-first-dance.jpg";
import groupCheerImg from "@/assets/real/weddings/sydney-blake-group-cheer.jpg";
import danceFloorImg from "@/assets/real/weddings/sydney-blake-dance-floor.jpg";
import forestImg from "@/assets/real/weddings/wedding-forest-ceremony.jpg";
import bridalPartyImg from "@/assets/real/weddings/wedding-bridal-party.jpg";
import toastsImg from "@/assets/real/weddings/wedding-tent-toasts.jpg";
import signImg from "@/assets/real/weddings/wedding-sign-charlene-vincent.jpg";
import hall2024Img from "@/assets/real/weddings/wedding-reception-hall-2024.jpg";
import tableImg from "@/assets/real/weddings/wedding-reception-tablesetting.jpg";
import bouquetImg from "@/assets/real/weddings/wedding-bouquet-catch.jpg";
import wineImg from "@/assets/real/weddings/wedding-wine-bottle.jpg";
import weddingFloorImg from "@/assets/real/weddings/wedding-dance-floor.jpg";
import desertOasisImg from "@/assets/corporate/desert-oasis-1.jpg";

const PHONE_HREF = "tel:+16138374488";
const YASH = "Photo: Yash Patel Photography";

const Section = ({ id, className = "", children }: { id?: string; className?: string; children: React.ReactNode }) => (
  <section id={id} className={`py-16 md:py-24 ${className}`}>
    <div className="container mx-auto px-5 max-w-5xl">{children}</div>
  </section>
);

/* 1 · Hero */
export const Hero = () => (
  <section id="hero" className="pt-2 pb-12 md:py-16">
    <div className="container mx-auto px-0 md:px-5 max-w-6xl grid md:grid-cols-2 gap-6 md:gap-12 items-center">
      <figure className="md:order-2">
        <img
          src={heroImg}
          alt="Sydney and Blake's grand entrance — both cheering, arms raised, with the DJ booth beside them"
          width={460}
          height={335}
          loading="eager"
          decoding="async"
          fetchPriority="high"
          className="w-full aspect-[3/2] object-cover md:rounded-2xl"
        />
        <figcaption className="px-5 md:px-0 mt-2 text-xs text-muted-foreground">{YASH}</figcaption>
      </figure>
      <div className="px-5 md:px-0">
        <p className="eyebrow mb-4">Ottawa &amp; Gatineau wedding DJ · Bilingual EN/FR</p>
        <h1 className="text-[2.5rem] leading-[1.05] md:text-6xl text-balance">
          Your wedding, beautifully celebrated. Your dance floor, full all night.
        </h1>
        <p lang="fr" className="mt-4 text-foreground italic">
          DJ de mariage à Ottawa et Gatineau — service bilingue, du premier pas de danse au dernier.
        </p>
        <p className="mt-4 text-lg measure">
          You get Jake — the DJ you booked, at your wedding, never a substitute.
        </p>
        <div className="mt-7 flex flex-col sm:flex-row gap-3">
          <Button variant="hero" size="lg" asChild>
            <Link to="/book">Check your date</Link>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <a href="#packages">See packages &amp; prices</a>
          </Button>
        </div>
      </div>
    </div>
  </section>
);

/* 2 · Proof strip (live-site claims only) */
const PROOF = [
  { big: "5.0 ★", small: `on Google · ${REVIEW_COUNT} five-star reviews` },
  { big: "500+", small: "events" },
  { big: "15+", small: "years behind the decks" },
  { big: "24 hr", small: "response to every inquiry" },
];
export const ProofStrip = () => (
  <section aria-label="Proof" className="border-y border-border bg-card">
    <dl className="container mx-auto px-5 max-w-5xl grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-6 py-8">
      {PROOF.map((p) => (
        <div key={p.big}>
          <dt className="font-display text-3xl text-foreground">{p.big}</dt>
          <dd className="text-sm text-muted-foreground mt-1">{p.small}</dd>
        </div>
      ))}
    </dl>
  </section>
);

/* 2b · Rooms and events Jake has really played. Add a name only after the gig. */
const PLAYED = [
  "Le Belvédère",
  "Domaine Perrault",
  "Ottawa River Barn",
  "Lago",
  "Canadian Museum of Nature",
  "Calypso",
  "Escapade after-parties",
];
export const PlayedAt = () => (
  <section aria-label="Where Jake has played" className="border-b border-border bg-card">
    <div className="container mx-auto px-5 max-w-5xl py-6 md:flex md:items-baseline md:gap-8">
      <p className="eyebrow shrink-0">Where Jake has played</p>
      <ul className="mt-3 md:mt-0 flex flex-wrap gap-x-5 gap-y-1.5 text-foreground">
        {PLAYED.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    </div>
  </section>
);

/* 3 · You book Jake */
const REASSURE = [
  ["We plan it together", "Consultations plus the Vibe Planner app: your must-plays, do-not-plays, timeline and vibe, settled before the day."],
  ["He reads the room — and MCs it", "Entrances, speeches and toasts in English and French, and live-mixed sets that keep grandparents and friends on the same floor."],
  ["Reliable, owned setup", "Pro sound and lighting Jake owns, set up and tested before guests arrive, with backup equipment and an emergency plan in Premium and Ultimate."],
];
export const BookJake = () => (
  <Section id="jake">
    <div className="grid md:grid-cols-[2fr_3fr] gap-8 md:gap-12 items-center">
      <figure>
        <img
          src={jakeImg}
          alt="Jake (DJ Hersky) clowning in the photo booth at Clara and Shane's wedding"
          width={1440}
          height={2560}
          loading="lazy"
          decoding="async"
          className="w-full max-w-sm mx-auto aspect-[4/5] object-cover object-[50%_35%] rounded-2xl"
        />
      </figure>
      <div>
        <h2 className="text-[2rem] leading-tight md:text-5xl">You book Jake. Jake DJs your wedding.</h2>
        <p className="mt-4 measure">
          Beatmaster DJ is Jake Hersky — owner, DJ and MC. The person you meet is the person behind the decks on your day.
        </p>
        <ul className="mt-6 space-y-5">
          {REASSURE.map(([t, d]) => (
            <li key={t} className="flex gap-3">
              <Check className="w-5 h-5 mt-1 text-primary shrink-0" aria-hidden="true" />
              <div>
                <h3 className="text-lg">{t}</h3>
                <p className="mt-1">{d}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </Section>
);

/* 4 · Peak moment: packed floor + one named review */
export const PeakMoment = () => (
  <Section id="moments" className="pb-10 md:pb-14">
    <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
      <figure>
        <img
          src={peakImg}
          alt="Sydney and Blake dancing in the middle of a packed tented dance floor"
          width={450}
          height={690}
          loading="lazy"
          decoding="async"
          className="w-full max-w-md mx-auto aspect-[3/4] object-cover rounded-2xl"
        />
        <figcaption className="mt-2 text-xs text-muted-foreground text-center">{YASH}</figcaption>
      </figure>
      <figure>
        <p className="eyebrow mb-3">Sydney &amp; Blake · tented wedding</p>
        <blockquote>
          <p className="font-display text-xl md:text-2xl leading-snug text-foreground">“{sydneyReview.quote}”</p>
        </blockquote>
        <figcaption className="mt-4 text-sm text-foreground font-semibold">
          {sydneyReview.name} · Wedding · Google review
        </figcaption>
      </figure>
    </div>
  </Section>
);

/* 5 · How the day flows */
const FLOW = [
  ["Ceremony", "Processional, signing and recessional music with clear mic audio — included from Classic up."],
  ["Cocktail hour", "Easy, warm background sets while photos happen — included from Premium up."],
  ["Dinner & MC", "Jake MCs entrances, speeches and toasts, bilingual EN/FR, and keeps the timeline moving."],
  ["Party", "Live mixing all night, reading the room until the last song."],
];
export const DayFlow = () => (
  <Section id="day" className="bg-secondary/50">
    <SectionHeader eyebrow="How the day flows" title="Ceremony to last song" align="left" />
    <ol className="grid gap-4 md:grid-cols-4">
      {FLOW.map(([t, d], i) => (
        <li key={t} className="rounded-2xl bg-card border border-border p-5">
          <span className="text-sm font-semibold text-primary">{i + 1}</span>
          <h3 className="mt-1 text-lg">{t}</h3>
          <p className="mt-1 text-[0.9375rem]">{d}</p>
        </li>
      ))}
    </ol>
  </Section>
);

/* 6 · Differentiators */
const ONLY = [
  ["Logo Pulse VJ visuals", "Included in Premium and Ultimate. Jake arranges the projector and screen; your names or monogram appear on screen with live visuals that move with the music. Jake controls the on-screen text live — and guests can even take a turn steering the visuals."],
  ["Vibe Planner app", "Plan your songs, must-plays, do-not-plays, timeline and overall vibe before the day, so Jake walks in knowing exactly your night."],
  ["QR song requests", "Guests scan a QR code at the event and send requests straight to the booth. Jake sees them live and decides what fits the floor."],
  ["A free drone moment", "When weather and venue allow, Jake may grab a free overhead group-photo moment with his mini drone. A bonus — never paid, never guaranteed."],
  ["Owner-operator, bilingual, live every time", "You get Jake himself, an EN/FR MC, and live mixing at every package — never a pre-made playlist."],
];
export const Differentiators = () => (
  <Section id="only-with-beatmaster">
    <SectionHeader eyebrow="Only with Beatmaster" title="What other DJs don't bring" align="left" />
    <ul className="grid gap-4 md:grid-cols-2">
      {ONLY.map(([t, d]) => (
        <li key={t} className="rounded-2xl border border-border bg-card p-6 border-l-4 border-l-gold">
          <h3 className="text-lg">{t}</h3>
          <p className="mt-2">{d}</p>
        </li>
      ))}
    </ul>
  </Section>
);

/* 7 · Packages & prices (data from BookingPage, single source for /book + checkout) */
const ROWS: Record<string, [string, boolean, boolean, boolean]> = {
  // hours, ceremony, cocktail hour, Logo Pulse visuals
  Essential: ["4 hours · reception only", false, false, false],
  Classic: ["6 hours", true, false, false],
  Premium: ["8 hours", true, true, true],
  Ultimate: ["10 hours · full day", true, true, true],
};
const Yes = ({ on, label }: { on: boolean; label: string }) => (
  <li className="flex items-center gap-2 py-1.5 border-b border-border text-[0.9375rem]">
    {on ? <Check className="w-4 h-4 text-primary" aria-hidden="true" /> : <Minus className="w-4 h-4 text-muted-foreground" aria-hidden="true" />}
    <span className={on ? "text-foreground" : "text-muted-foreground"}>
      {label}
      <span className="sr-only">{on ? ": included" : ": not included"}</span>
    </span>
  </li>
);
export const WeddingPackages = () => (
  <Section id="packages">
    <SectionHeader
      eyebrow="Packages & prices"
      title="$2,034–$5,650"
      sub="Four clear wedding packages. Every one includes Jake as your DJ and MC, live mixing, music consultation and pro sound."
      align="left"
      className="mb-4 md:mb-5"
    />
    <p className="mb-10 md:mb-14 max-w-2xl text-base md:text-lg leading-relaxed text-balance font-semibold text-foreground">
      Flat fee pricing — the price you see is the price you pay. No taxes or surprise fees added on top.
    </p>
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
      {(packageData["weddings"] ?? []).map((pkg) => {
        const [hours, ceremony, cocktail, visuals] = ROWS[pkg.name] ?? ["", false, false, false];
        return (
          <article
            key={pkg.name}
            className={`relative flex flex-col rounded-2xl bg-card p-6 border ${pkg.featured ? "border-2 border-primary shadow-md" : "border-border"}`}
          >
            {pkg.featured && (
              <p className="absolute -top-3.5 left-5 whitespace-nowrap rounded-full bg-primary px-3 py-1 text-sm font-semibold text-primary-foreground">
                {/* full label is wider than a 4-column card, so drop the suffix at lg */}
                Most Popular<span className="lg:hidden"> · complete wedding</span>
              </p>
            )}
            <h3 className="font-display text-2xl">{pkg.name}</h3>
            <p className="mt-1 text-[0.9375rem]">{pkg.description}</p>
            <p className="mt-4">
              <span className="text-3xl font-semibold text-foreground">{pkg.price}</span>
            </p>
            <ul className="mt-4">
              <li className="py-1.5 border-b border-border text-[0.9375rem] font-semibold text-foreground">{hours}</li>
              <Yes on={ceremony} label="Ceremony music" />
              <Yes on={cocktail} label="Cocktail hour" />
              <Yes on={visuals} label="Logo Pulse VJ visuals" />
            </ul>
            <h4 className="mt-5 text-sm font-semibold uppercase tracking-wide text-muted-foreground">Everything included</h4>
            <ul className="mt-2 space-y-2 flex-1">
              {pkg.features.map((f) => (
                <li key={f} className="flex gap-2 text-[0.9375rem] text-foreground">
                  <Check className="w-4 h-4 mt-1 text-primary shrink-0" aria-hidden="true" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <Button variant={pkg.featured ? "hero" : "outline"} size="lg" className="mt-6 w-full" asChild>
              <Link to="/book">Check your date</Link>
            </Button>
          </article>
        );
      })}
    </div>
    <p className="mt-8 text-foreground measure">
      “Hersky is one of the most knowledgeable and hardest working DJs in the game. Highly recommend!”{" "}
      <span className="text-muted-foreground">— Matt Brisson, Google review</span>
    </p>
    <details id="addons" className="mt-8 rounded-2xl border border-border bg-card scroll-mt-24">
      <summary className="cursor-pointer min-h-[52px] flex items-center px-6 font-semibold text-foreground">
        Add-ons — sparklers, photo booth, extra hours and more
      </summary>
      <ul className="px-4 md:px-6 pb-4 divide-y divide-border">
        {addons.map((a) => (
          <li key={a.id}>
            <Link
              to={a.customQuoteOnly ? "/contact" : `/addons/${a.id}`}
              className="flex items-center justify-between gap-4 min-h-[52px] py-2 hover:text-primary"
            >
              <span className="text-foreground">
                {a.name}
                {a.id === "extra-hours" && (
                  <span className="block text-sm text-muted-foreground">$200/hr pre-booked · $250/hr day-of if available</span>
                )}
              </span>
              <span className="shrink-0 font-semibold text-foreground">
                {a.priceDisplay}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </details>
  </Section>
);

/* 8 · Process */
const STEPS = [
  ["Check your date", "Tell us your date and venue — we reply within 24 hours."],
  ["Short call", "Meet Jake, talk through your day and pick the package that fits."],
  ["Plan music & timeline", "Consultations and the Vibe Planner: must-plays, do-not-plays, every moment."],
  ["Your wedding day", "Jake sets up, runs the timeline and keeps the floor full."],
];
export const Process = () => (
  <Section id="process" className="bg-secondary/50">
    <SectionHeader eyebrow="How booking works" title="Four calm steps" align="left" />
    <ol className="grid gap-4 md:grid-cols-4">
      {STEPS.map(([t, d], i) => (
        <li key={t} className="flex gap-4 md:block">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-foreground text-background font-semibold">
            {i + 1}
          </span>
          <div className="md:mt-3">
            <h3 className="text-lg">{t}</h3>
            <p className="mt-1 text-[0.9375rem]">{d}</p>
          </div>
        </li>
      ))}
    </ol>
  </Section>
);

/* 9 · Gallery — real weddings, credited */
const GALLERY: { src: string; alt: string; w: number; h: number; credit?: string }[] = [
  { src: groupCheerImg, alt: "The whole wedding crew cheering for Sydney and Blake outdoors", w: 460, h: 250, credit: "Yash Patel Photography" },
  { src: firstDanceImg, alt: "Sydney and Blake's first dance, black and white", w: 460, h: 310, credit: "Yash Patel Photography" },
  { src: danceFloorImg, alt: "Guests dancing hard at Sydney and Blake's tented reception", w: 460, h: 240, credit: "Yash Patel Photography" },
  { src: forestImg, alt: "Forest wedding ceremony with guests on wooden benches", w: 1080, h: 1920 },
  { src: bridalPartyImg, alt: "Bride and bridal party walking across a summer meadow", w: 720, h: 1280 },
  { src: toastsImg, alt: "A guitar-and-speech toast under string lights in a wedding tent", w: 720, h: 1280 },
  { src: signImg, alt: "Welcome sign at Charlene and Vincent's wedding, Wakefield QC", w: 1440, h: 2560 },
  { src: hall2024Img, alt: "Guests on the floor at a reception hall wedding", w: 720, h: 1280 },
  { src: weddingFloorImg, alt: "Packed wedding dance floor under the chandelier", w: 720, h: 1280 },
  { src: tableImg, alt: "Reception tables set with red roses before guests arrive", w: 1080, h: 1920 },
  { src: bouquetImg, alt: "Bouquet-catch selfie on the dock at a lakeside wedding", w: 720, h: 1280 },
  { src: wineImg, alt: "Custom C|V label wine bottle at a reception", w: 1440, h: 2560 },
];
export const Gallery = () => (
  <Section id="gallery">
    <SectionHeader eyebrow="Real weddings" title="Moments from the floor" align="left" />
    <ul className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {GALLERY.map((g) => (
        <li key={g.src}>
          <figure>
            <img src={g.src} alt={g.alt} width={g.w} height={g.h} loading="lazy" decoding="async" className="w-full aspect-[4/5] object-cover rounded-xl" />
            {g.credit && <figcaption className="mt-1 text-xs text-muted-foreground">Photo: {g.credit}</figcaption>}
          </figure>
        </li>
      ))}
    </ul>
  </Section>
);

/* 10 · Corporate & events (secondary) */
const QUIET = [
  ["/packages/private", "Private parties"],
  ["/packages/schools", "School events"],
  ["/packages/karaoke", "Karaoke"],
  ["/packages/av", "AV & lighting"],
  ["/packages/edm", "Festival & Party Nights"],
  ["/mentorship", "DJ mentorship"],
] as const;
export const CorporateBand = () => (
  <Section id="corporate" className="bg-secondary/50">
    <div className="grid md:grid-cols-2 gap-8 items-center">
      <figure>
        <img
          src={desertOasisImg}
          alt="DJ Hersky live at Desert Oasis — Nature Nocturne, Canadian Museum of Nature"
          width={1920}
          height={1440}
          loading="lazy"
          decoding="async"
          className="w-full aspect-[4/3] object-cover rounded-2xl"
        />
        <figcaption className="mt-2 text-xs text-muted-foreground">Photo: Tim Skinner © Canadian Museum of Nature</figcaption>
      </figure>
      <div>
        <p className="eyebrow mb-3">Corporate &amp; events</p>
        <h2 className="text-[2rem] leading-tight md:text-4xl">Galas, conferences and holiday parties</h2>
        <p className="mt-3">
          The same polish for your company — most recently Desert Oasis at Nature Nocturne, Canadian Museum of Nature.
        </p>
        <ul className="mt-4 grid grid-cols-2 gap-2">
          {(packageData["corporate"] ?? []).map((p) => (
            <li key={p.name} className="rounded-xl bg-card border border-border px-4 py-3">
              <span className="block text-sm text-muted-foreground">{p.name}</span>
              <span className="font-semibold text-foreground">{p.price}</span>
            </li>
          ))}
        </ul>
        <Button variant="outline" size="lg" className="mt-5" asChild>
          <Link to="/packages/corporate">See corporate packages</Link>
        </Button>
      </div>
    </div>
    <nav aria-label="Other events" className="mt-10">
      <p className="text-sm font-semibold text-foreground mb-2">Also available</p>
      <ul className="flex flex-wrap gap-2">
        {QUIET.map(([to, label]) => (
          <li key={to}>
            <Link to={to} className="inline-flex min-h-12 items-center rounded-full border border-border bg-card px-4 text-[0.9375rem] text-foreground hover:border-primary">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  </Section>
);

/* 11 · FAQ — answers only from repo terms/data */
const FAQS = [
  ["How do we hold our date?", "Check your date first. Your date is reserved once a signed agreement and a 50% deposit are received (the deposit is non-refundable, per our terms). The balance is due on or before the event date."],
  ["Do you travel?", "Ottawa and Gatineau are home base. Further out? Mention your venue when you check your date."],
  ["Is ceremony music included?", "Classic includes ceremony music; Premium adds cocktail hour; Ultimate is full-day coverage including the ceremony. Essential is reception only — no ceremony."],
  ["Can we choose songs — and ban some?", "Yes. Must-plays, do-not-plays and your timeline are planned together in consultations and the Vibe Planner app."],
  ["When do you set up?", "Setup timing is planned with you and your venue, so everything is in place and tested before guests arrive."],
  ["Is that the final price?", "Yes. Every price is a flat fee — no taxes or extra fees are added on top, so the price you see is the price you pay."],
  ["Can you MC in French and English?", "Yes — Jake is a bilingual EN/FR MC."],
  ["What if equipment fails?", "Jake brings pro gear he owns and maintains. Premium and Ultimate include backup equipment and an emergency plan."],
  ["Can we add extra hours?", "Yes — $200/hr pre-booked (the Extra Hours add-on is 2 hours for $400), or $250/hr day-of if available."],
];
export const FAQ = () => (
  <Section id="faq">
    <SectionHeader eyebrow="FAQ" title="Questions couples ask" align="left" />
    <div className="divide-y divide-border border-y border-border">
      {FAQS.map(([q, a]) => (
        <details key={q} className="group">
          <summary className="cursor-pointer list-none min-h-[56px] flex items-center justify-between gap-4 py-3 font-semibold text-foreground">
            {q}
            <span aria-hidden="true" className="text-primary text-xl group-open:rotate-45 transition-transform">+</span>
          </summary>
          <p className="pb-4 measure">{a}</p>
        </details>
      ))}
    </div>
  </Section>
);

/* 12 · Final CTA */
export const FinalCTA = () => (
  <Section id="check-date" className="bg-secondary">
    <h2 className="text-[2rem] leading-tight md:text-5xl">Check your date with Jake</h2>
    <p className="mt-3 measure text-foreground">
      Send the form below or call — you'll hear back within 24 hours.
    </p>
    <div className="mt-6 flex flex-col sm:flex-row gap-3">
      <Button variant="hero" size="lg" asChild>
        <Link to="/book">Check your date</Link>
      </Button>
      <Button variant="outline" size="lg" asChild>
        <a href={PHONE_HREF}><Phone aria-hidden="true" /> 613-837-4488</a>
      </Button>
      <Button variant="outline" size="lg" asChild>
        <a href="mailto:hersky.ott@gmail.com"><Mail aria-hidden="true" /> hersky.ott@gmail.com</a>
      </Button>
    </div>
  </Section>
);

/* Mentorship teaser — small, near the end */
export const MentorshipTeaser = () => (
  <div className="container mx-auto px-5 max-w-5xl py-8">
    <p className="text-foreground">
      <Star className="inline w-4 h-4 text-gold mr-1" aria-hidden="true" />
      Want to learn to DJ? Jake also offers 1-on-1 mentorship.{" "}
      <Link to="/mentorship" className="inline-flex min-h-12 items-center font-semibold text-primary underline underline-offset-4">
        Explore DJ mentorship
      </Link>
    </p>
  </div>
);

/* Sticky phone bar: only between the hero and the contact form/footer, so it
   never covers form fields or the footer CTA. */
export const StickyBar = () => {
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const hero = document.getElementById("hero");
    const blockers = ["contact", "check-date", "site-footer"].map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    if (!hero) return;
    const visible = new Map<Element, boolean>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => visible.set(e.target, e.isIntersecting));
      const heroIn = visible.get(hero) ?? true;
      setShow(!heroIn && !blockers.some((b) => visible.get(b)));
    });
    [hero, ...blockers].forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  if (!show) return null;
  return (
    <div className="md:hidden fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 px-4 pt-3 pb-safe">
      <div className="flex gap-3">
        <Button variant="hero" className="flex-1 h-12" asChild>
          <Link to="/book">Check your date</Link>
        </Button>
        <Button variant="outline" className="h-12 px-5" asChild>
          <a href={PHONE_HREF} aria-label="Call Jake at 613-837-4488"><Phone aria-hidden="true" /> Call</a>
        </Button>
      </div>
    </div>
  );
};
