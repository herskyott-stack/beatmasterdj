import { FormEvent } from "react";
import { Phone, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "@/lib/router-compat";
import { supabase } from "@/integrations/supabase/client";
import { copyLeadToHub } from "@/lib/hubCopy";
import { packageData } from "@/lib/bookingCatalog";
import { GOOGLE_REVIEWS_URL, REVIEW_COUNT, sergiuReview, sydneyReview, testimonials } from "@/lib/reviews";
import heroImage from "@/assets/real/weddings/sydney-blake-dance-floor.jpg";

type Lang = "en" | "fr";

const PHONE_HREF = "tel:+16138374488";
const EMAIL = "hersky.ott@gmail.com";

const briannaReview = testimonials.find((t) => t.name === "Brianna Prekob")!;
const reviews = [
  { name: sergiuReview.name, event: sergiuReview.event, quote: sergiuReview.paragraphs[0] },
  { name: sydneyReview.name, event: sydneyReview.event, quote: sydneyReview.quote },
  { name: briannaReview.name, event: briannaReview.event, quote: briannaReview.quote },
];

const frPrice = new Intl.NumberFormat("fr-CA", { style: "currency", currency: "CAD", maximumFractionDigits: 0 });

const copy = {
  en: {
    call: "Call (613) 837-4488",
    h1: "Wedding DJ in Ottawa",
    sub: `Owner-operator: you get Jake Hersky (DJ Hersky) at your wedding, never a substitute. Bilingual EN/FR MC, live mixing, 500+ events, and 5.0 stars from ${REVIEW_COUNT} Google reviews.`,
    heroAlt: "Guests dancing under warm lights in a wedding tent while DJ Hersky plays the reception in Ottawa",
    formTitle: "Is your date still open?",
    fields: { event_date: "Wedding date", venue: "Venue", name: "Your name", phone: "Phone", email: "Email" },
    placeholders: { venue: "e.g. Le Belvédère, Gatineau", name: "Jane Smith", phone: "(613) 555-0100", email: "jane@example.com" },
    heard: { label: "How did you hear about Jake? (optional)", pick: "Pick one", options: ["Google", "Instagram", "A venue, planner or photographer", "A friend or family", "I saw Jake play", "A wedding show", "Somewhere else"] },
    submit: "Check my date",
    subject: "New DJ Booking Inquiry — Wedding Date Check",
    autoresponse: "Thanks for reaching out to Beatmaster DJ! I got your inquiry and will get back to you within 24 hours. — Jake",
    packagesTitle: "Wedding packages",
    flatFee: "Flat fee pricing — the price you see is the price you pay. No taxes or surprise fees added on top.",
    deposit: "A 50% deposit holds your date.",
    descriptions: {} as Record<string, string>,
    popular: "Most popular",
    fullDetails: "See full package details",
    whyTitle: "Why couples book Jake",
    why: [
      ["Owner-operator", "Jake DJs every wedding himself — never a substitute."],
      ["Bilingual EN/FR", "MC announcements in English and French, so both families feel at home."],
      ["Live mixing at every package", "Real live mixing and transitions — never a playlist."],
      ["Sound + lighting included", "Professional sound system, microphones and lighting in every package."],
      ["Backup plan", "Backup equipment and an emergency plan come with Premium and Ultimate."],
    ],
    reviewsTitle: "What couples say",
    stars: "5 out of 5 stars",
    googleLink: `Read all ${REVIEW_COUNT} reviews on Google`,
    faqTitle: "Questions couples ask",
    faq: [
      ["Is the price I see the final price?", "Yes. Every package is a flat fee — the price you see is the price you pay, with no taxes or surprise fees added on top."],
      ["How does the deposit work?", "A 50% deposit holds your date. The balance is due 7 days before the event."],
      ["Can you MC in English and French?", "Yes. Jake is a bilingual EN/FR MC and can run your announcements in either language or both."],
      ["Who will actually DJ my wedding?", "Jake Hersky (DJ Hersky), every time. Beatmaster DJ is owner-operated — never a substitute."],
    ],
    ctaTitle: "Ready to lock in your date?",
    ctaBook: "Book online",
    footerRights: "Beatmaster DJ · Ottawa & Gatineau",
    privacy: "Privacy",
    terms: "Terms",
  },
  fr: {
    call: "Appeler le (613) 837-4488",
    h1: "DJ de mariage à Ottawa",
    sub: `Propriétaire-exploitant : c'est Jake Hersky (DJ Hersky) qui anime votre mariage, jamais un remplaçant. Animation bilingue FR/EN, mixage en direct, plus de 500 événements et 5,0 étoiles sur ${REVIEW_COUNT} avis Google.`,
    heroAlt: "Invités qui dansent sous un éclairage chaleureux dans une tente de mariage pendant que DJ Hersky anime la réception à Ottawa",
    formTitle: "Votre date est-elle encore libre?",
    fields: { event_date: "Date du mariage", venue: "Lieu de réception", name: "Votre nom", phone: "Téléphone", email: "Courriel" },
    placeholders: { venue: "ex. Le Belvédère, Gatineau", name: "Marie Tremblay", phone: "(613) 555-0100", email: "marie@exemple.com" },
    heard: { label: "Comment avez-vous entendu parler de Jake? (facultatif)", pick: "Choisissez", options: ["Google", "Instagram", "Une salle, un planificateur ou un photographe", "Un ami ou la famille", "J'ai vu Jake jouer", "Un salon du mariage", "Ailleurs"] },
    submit: "Vérifier ma date",
    subject: "Nouvelle demande DJ mariage — vérification de date",
    autoresponse: "Merci d'avoir contacté Beatmaster DJ! J'ai bien reçu votre demande et je vous réponds d'ici 24 heures. — Jake",
    packagesTitle: "Forfaits mariage",
    flatFee: "Prix fixe tout inclus — le prix affiché est le prix que vous payez. Aucune taxe ni frais surprise ajouté.",
    deposit: "Un acompte de 50 % réserve votre date.",
    descriptions: {
      Essential: "4 heures — réception seulement, la cérémonie n'est pas incluse",
      Classic: "6 heures — le mariage complet, de la cérémonie à la dernière danse",
      Premium: "8 heures — cérémonie, cocktail et réception, avec projections visuelles",
      Ultimate: "10 heures — l'expérience de luxe complète, toute la journée, cérémonie incluse",
    } as Record<string, string>,
    popular: "Le plus populaire",
    fullDetails: "Voir le détail des forfaits (en anglais)",
    whyTitle: "Pourquoi les couples choisissent Jake",
    why: [
      ["Propriétaire-exploitant", "Jake anime lui-même chaque mariage — jamais un remplaçant."],
      ["Bilingue FR/EN", "Animation en français et en anglais, pour que les deux familles se sentent chez elles."],
      ["Mixage en direct dans chaque forfait", "Du vrai mixage en direct et des transitions — jamais une simple liste de lecture."],
      ["Son et éclairage inclus", "Système de son professionnel, micros et éclairage dans chaque forfait."],
      ["Plan de secours", "Équipement de secours et plan d'urgence inclus avec les forfaits Premium et Ultimate."],
    ],
    reviewsTitle: "Ce que disent les couples",
    stars: "5 étoiles sur 5",
    googleLink: `Lire les ${REVIEW_COUNT} avis sur Google`,
    faqTitle: "Questions fréquentes",
    faq: [
      ["Le prix affiché est-il le prix final?", "Oui. Chaque forfait est à prix fixe — le prix affiché est le prix que vous payez, sans taxe ni frais surprise ajouté."],
      ["Comment fonctionne l'acompte?", "Un acompte de 50 % réserve votre date. Le solde est payable 7 jours avant l'événement."],
      ["Animez-vous en français et en anglais?", "Oui. Jake est un animateur bilingue FR/EN et peut faire vos annonces dans l'une ou l'autre langue, ou les deux."],
      ["Qui sera vraiment le DJ de mon mariage?", "Jake Hersky (DJ Hersky), chaque fois. Beatmaster DJ est géré par son propriétaire — jamais un remplaçant."],
    ],
    ctaTitle: "Prêts à réserver votre date?",
    ctaBook: "Réserver en ligne",
    footerRights: "Beatmaster DJ · Ottawa et Gatineau",
    privacy: "Confidentialité",
    terms: "Conditions",
  },
} satisfies Record<Lang, unknown>;

// Same lead capture as ContactSection: save to the admin Leads pipeline, but
// never block the FormSubmit email on it.
const saveLeadToAdmin = (form: HTMLFormElement) => {
  const data = new FormData(form);
  const venue = String(data.get("venue") ?? "").trim();
  const eventDate = String(data.get("event_date") ?? "").trim();
  const heardFrom = String(data.get("heard_from") ?? "").trim();
  copyLeadToHub({
    name: String(data.get("name") ?? "").trim() || "Website inquiry",
    email: String(data.get("email") ?? "").trim(),
    phone: String(data.get("phone") ?? "").trim(),
    details: ["Wedding date check", eventDate && `Date: ${eventDate}`, venue && `Venue: ${venue}`, heardFrom && `Heard about Jake from: ${heardFrom}`],
  });
  const insertPromise = supabase.from("leads").insert({
    name: String(data.get("name") ?? "").trim() || "Website inquiry",
    email: String(data.get("email") ?? "").trim(),
    phone: String(data.get("phone") ?? "").trim() || null,
    service_interest: "booking-inquiry",
    message: venue ? `Venue: ${venue}` : null,
    metadata: {
      source: "Wedding landing page — beatmasterdj.ca",
      page: window.location.pathname,
      event_date: String(data.get("event_date") ?? ""),
      venue,
      heard_from: heardFrom || null,
      status: "New",
    },
  });
  return Promise.race([
    insertPromise.then(({ error }) => {
      if (error) console.error("Failed to save lead to admin:", error.message);
    }),
    new Promise((resolve) => setTimeout(resolve, 1500)),
  ]);
};

const handleDateCheckSubmit = async (event: FormEvent<HTMLFormElement>) => {
  event.preventDefault();
  const form = event.currentTarget;
  try {
    await saveLeadToAdmin(form);
  } catch {
    // Lead capture must never block the inquiry email.
  }
  form.submit();
};

const inputClasses =
  "w-full px-4 py-3 rounded-lg bg-muted border border-border focus:border-primary focus:outline-hidden focus:ring-1 focus:ring-primary transition-all";

const Stars = ({ label }: { label: string }) => (
  <div className="flex gap-0.5 text-primary" role="img" aria-label={label}>
    {Array.from({ length: 5 }, (_, i) => (
      <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
    ))}
  </div>
);

const WeddingLanding = ({ lang }: { lang: Lang }) => {
  const t = copy[lang];
  const fieldIds = (name: string) => `wl-${name}`;

  return (
    <div lang={lang} className="min-h-screen bg-background text-foreground pb-28">
      <header className="border-b border-border bg-background/95">
        <div className="container mx-auto px-4 h-14 flex items-center justify-between gap-4">
          <Link to="/" className="font-display text-lg font-semibold">Beatmaster DJ</Link>
          <Button variant="outline" size="sm" asChild>
            <a href={PHONE_HREF}><Phone aria-hidden="true" /> {t.call}</a>
          </Button>
        </div>
      </header>

      <main>
        <section className="container mx-auto px-4 py-8 md:py-12 grid lg:grid-cols-2 gap-8 items-start">
          <div className="space-y-4">
            <h1 className="font-display text-4xl md:text-5xl font-semibold">{t.h1}</h1>
            <p className="text-lg text-muted-foreground">{t.sub}</p>
            <img
              src={heroImage}
              alt={t.heroAlt}
              className="hidden lg:block w-full rounded-xl object-cover aspect-[4/3]"
              fetchPriority="high"
            />
          </div>

          <Card id="check-date">
            <CardContent className="p-6 md:p-8">
              <h2 className="font-display text-2xl font-semibold mb-4">{t.formTitle}</h2>
              <form action="https://formsubmit.co/hersky.ott@gmail.com" method="POST" className="space-y-4" onSubmit={handleDateCheckSubmit}>
                <input type="hidden" name="_subject" value={t.subject} />
                <input type="hidden" name="_captcha" value="false" />
                <input type="hidden" name="_template" value="table" />
                <input type="hidden" name="_autoresponse" value={t.autoresponse} />
                <div>
                  <label htmlFor={fieldIds("event_date")} className="block text-sm font-medium mb-2">{t.fields.event_date}</label>
                  <input id={fieldIds("event_date")} type="date" name="event_date" className={inputClasses} required />
                </div>
                <div>
                  <label htmlFor={fieldIds("venue")} className="block text-sm font-medium mb-2">{t.fields.venue}</label>
                  <input id={fieldIds("venue")} type="text" name="venue" className={inputClasses} placeholder={t.placeholders.venue} required />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor={fieldIds("name")} className="block text-sm font-medium mb-2">{t.fields.name}</label>
                    <input id={fieldIds("name")} type="text" name="name" autoComplete="name" className={inputClasses} placeholder={t.placeholders.name} required />
                  </div>
                  <div>
                    <label htmlFor={fieldIds("phone")} className="block text-sm font-medium mb-2">{t.fields.phone}</label>
                    <input id={fieldIds("phone")} type="tel" name="phone" autoComplete="tel" className={inputClasses} placeholder={t.placeholders.phone} required />
                  </div>
                </div>
                <div>
                  <label htmlFor={fieldIds("email")} className="block text-sm font-medium mb-2">{t.fields.email}</label>
                  <input id={fieldIds("email")} type="email" name="email" autoComplete="email" className={inputClasses} placeholder={t.placeholders.email} required />
                </div>
                <div>
                  <label htmlFor={fieldIds("heard_from")} className="block text-sm font-medium mb-2">{t.heard.label}</label>
                  <select id={fieldIds("heard_from")} name="heard_from" defaultValue="" className={inputClasses}>
                    <option value="">{t.heard.pick}</option>
                    {t.heard.options.map((option) => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                </div>
                <Button type="submit" variant="hero" className="w-full h-12">{t.submit}</Button>
              </form>
            </CardContent>
          </Card>

          <img src={heroImage} alt={t.heroAlt} className="lg:hidden w-full rounded-xl object-cover aspect-[4/3]" loading="lazy" />
        </section>

        <section className="bg-card/40 border-y border-border py-12 md:py-16">
          <div className="container mx-auto px-4">
            <h2 className="font-display text-3xl font-semibold mb-2">{t.packagesTitle}</h2>
            <p className="text-muted-foreground">{t.flatFee}</p>
            <p className="text-muted-foreground mb-8">{t.deposit}</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {(packageData["weddings"] ?? []).map((pkg) => (
                <Card key={pkg.name} className={pkg.featured ? "border-primary" : undefined}>
                  <CardContent className="p-6 space-y-2">
                    {pkg.featured && <p className="text-xs font-semibold uppercase tracking-wide text-primary">{t.popular}</p>}
                    <h3 className="font-display text-xl font-semibold">{pkg.name}</h3>
                    <p className="text-2xl font-semibold">{lang === "fr" ? frPrice.format(pkg.priceNum) : pkg.price}</p>
                    <p className="text-sm text-muted-foreground">{t.descriptions[pkg.name] ?? pkg.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
            <Link to="/packages/weddings" className="inline-block mt-6 font-medium text-primary underline underline-offset-4">{t.fullDetails}</Link>
          </div>
        </section>

        <section className="container mx-auto px-4 py-12 md:py-16">
          <h2 className="font-display text-3xl font-semibold mb-8">{t.whyTitle}</h2>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {t.why.map(([title, body]) => (
              <li key={title}>
                <h3 className="font-semibold mb-1">{title}</h3>
                <p className="text-muted-foreground">{body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="bg-card/40 border-y border-border py-12 md:py-16">
          <div className="container mx-auto px-4">
            <h2 className="font-display text-3xl font-semibold mb-8">{t.reviewsTitle}</h2>
            <div className="grid lg:grid-cols-3 gap-4">
              {reviews.map((r) => (
                <Card key={r.name}>
                  <CardContent className="p-6 space-y-3">
                    <Stars label={t.stars} />
                    <blockquote className="text-sm leading-relaxed">{r.quote}</blockquote>
                    <p className="text-sm font-semibold">{r.name} · {r.event}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
            <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer" className="inline-block mt-6 font-medium text-primary underline underline-offset-4">{t.googleLink}</a>
          </div>
        </section>

        <section className="container mx-auto px-4 py-12 md:py-16 max-w-3xl">
          <h2 className="font-display text-3xl font-semibold mb-6">{t.faqTitle}</h2>
          {/* Native details keeps every answer in the server HTML for crawlers. */}
          <div className="divide-y divide-border border-y border-border">
            {t.faq.map(([q, a]) => (
              <details key={q} className="py-4">
                <summary className="cursor-pointer font-semibold">{q}</summary>
                <p className="mt-2 text-muted-foreground">{a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="container mx-auto px-4 pb-12 md:pb-16 text-center">
          <h2 className="font-display text-3xl font-semibold mb-6">{t.ctaTitle}</h2>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button variant="hero" className="h-12" asChild>
              <a href={PHONE_HREF}><Phone aria-hidden="true" /> {t.call}</a>
            </Button>
            <Button variant="outline" className="h-12" asChild>
              <Link to="/book">{t.ctaBook}</Link>
            </Button>
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-6 text-sm text-muted-foreground">
        <div className="container mx-auto px-4 flex flex-wrap gap-x-6 gap-y-2 justify-center">
          <span>{t.footerRights}</span>
          <a href={PHONE_HREF} className="hover:text-foreground">(613) 837-4488</a>
          <a href={`mailto:${EMAIL}`} className="hover:text-foreground">{EMAIL}</a>
          <Link to="/privacy" className="hover:text-foreground">{t.privacy}</Link>
          <Link to="/terms" className="hover:text-foreground">{t.terms}</Link>
        </div>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 px-4 pt-3 pb-safe">
        <Button variant="hero" className="w-full max-w-md mx-auto flex h-12" asChild>
          <a href={PHONE_HREF}><Phone aria-hidden="true" /> {t.call}</a>
        </Button>
      </div>
    </div>
  );
};

export default WeddingLanding;
