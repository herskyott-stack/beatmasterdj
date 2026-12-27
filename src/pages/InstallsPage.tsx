import { ArrowRight, Check, ChevronDown, Star } from "lucide-react";
import { Link } from "@/lib/router-compat";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AvSwitch from "@/components/AvSwitch";
import InstallBuilder from "@/components/InstallBuilder";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CARE_PLANS, INSTALL_PACKAGES } from "@/lib/bookingCatalog";
import heroImg from "@/assets/real/parford-1.jpg";
import controllerImg from "@/assets/gear/wmx1.webp";

const WALKTHROUGH = "/contact?for=install";

const STEPS = [
  [
    "We listen",
    "A free walkthrough of your room. You tell us who comes in, what falls flat and what you want to spend.",
  ],
  [
    "We plan it together",
    "You get a layout, a parts list and one written price. Move things around until it feels right.",
  ],
  [
    "We take over your place",
    "We mount, wire, program and tune it on your closed days, so you keep your weekends.",
  ],
  [
    "You run the night",
    "Your staff learn the controller, and Jake is there for the first big night.",
  ],
];

const PROBLEMS: [string, string][] = [
  [
    "The room feels dead until 11",
    "We save scenes for doors, warm-up, peak and last call. The room changes through the night at the press of a button.",
  ],
  [
    "Nobody on staff knows how to run it",
    "Every scene gets a named button. We train your team and leave a one-page guide at the bar.",
  ],
  [
    "We don't want cables everywhere",
    "Wireless DMX sends the light show through the air. Each light still needs power, so we plan around the outlets you have.",
  ],
  [
    "Wireless drops out when it gets busy",
    "We test with your Wi-Fi on and the room set up as it will be. Any weak spot gets a cable, and a wired backup is ready behind the booth.",
  ],
  [
    "The bass is muddy, or the neighbours complain",
    "We aim the speakers at the floor, tune them to the room and set a limiter so nobody can push past the level you choose.",
  ],
  [
    "Our ceiling is low, or there's nothing to hang from",
    "We measure first and use wall mounts, floor stands or truss to suit. Everything overhead gets a safety cable. If we can't confirm a ceiling will hold it, an engineer checks it before we hang anything.",
  ],
  [
    "We keep tripping breakers",
    "LED lights draw far less than old club lights. We add up the load first. If you need new outlets or circuits, a licensed electrician does that work. You hire and pay them separately.",
  ],
  [
    "Haze might set off the fire alarm",
    "We check with your alarm company before we test. If haze won't work in your building, we design the show without it.",
  ],
  [
    "We can't close for a renovation",
    "We work on your closed days and can split the job into stages.",
  ],
  [
    "It always breaks on a Friday",
    "Care plans cover regular testing and put you first in line. Until a repair is done, we can bring in lights from our own rig when they're free.",
  ],
  [
    "We can't pay for it all at once",
    "Start by renting for a night. Or install the lights first and add sound later. The controller has room to grow.",
  ],
];

const InstallsPage = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <main className="pt-28 pb-16">
      <AvSwitch active="install" />

      <section className="container mx-auto px-4 mb-20">
        <div className="grid items-center gap-8 lg:grid-cols-2 max-w-6xl mx-auto">
          <div>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground tracking-tight">
              Turn your place into the one people talk about
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Permanent lights and sound for clubs, bars, event centres and
              small businesses in Ottawa. Designed with you, installed by Jake,
              run from one controller.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button variant="hero" size="lg" asChild>
                <Link to={WALKTHROUGH}>Book a free walkthrough</Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a href="#build">Build your own</a>
              </Button>
            </div>
          </div>
          <img
            src={heroImg}
            alt="DJ Hersky's lights and screens running at a club night"
            className="w-full aspect-[4/3] object-cover rounded-2xl"
          />
        </div>
      </section>

      <section className="container mx-auto px-4 mb-20 max-w-6xl">
        <h2 className="font-display text-3xl font-bold text-foreground mb-8">
          How it goes
        </h2>
        <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(([title, text], i) => (
            <li key={title} className="border-t-2 border-primary pt-4">
              <span className="font-display text-2xl font-bold text-primary">
                {i + 1}
              </span>
              <h3 className="font-display text-xl font-semibold text-foreground mt-1">
                {title}
              </h3>
              <p className="mt-2 text-muted-foreground">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section
        id="prices"
        className="container mx-auto px-4 mb-20 max-w-7xl scroll-mt-28"
      >
        <h2 className="font-display text-3xl font-bold text-foreground">
          Install prices
        </h2>
        <p className="mt-3 mb-10 max-w-2xl text-muted-foreground">
          Starting prices with equipment, mounting, programming and lessons.
          Your written quote shows the final total, with any tax or lift rental
          listed. New wiring is extra: you hire and pay a licensed electrician
          for that.
        </p>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {INSTALL_PACKAGES.map((p) => (
            <Card
              key={p.name}
              variant={p.featured ? "featured" : "glass"}
              className="relative flex flex-col"
            >
              {p.featured && (
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-primary px-4 py-1 text-xs font-semibold text-primary-foreground">
                  <Star className="w-3 h-3 fill-current" /> Best place to start
                </span>
              )}
              <CardContent className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-xl font-semibold text-foreground">
                  {p.name}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">{p.room}</p>
                <p className="mt-4">
                  <span className="text-muted-foreground">from </span>
                  <span className="font-display text-4xl font-bold text-foreground">
                    {p.from}
                  </span>
                </p>
                <ul className="mt-5 mb-6 flex-1 space-y-3">
                  {p.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-3 text-sm text-muted-foreground"
                    >
                      <Check className="w-5 h-5 shrink-0 text-primary" /> {f}
                    </li>
                  ))}
                </ul>
                <Button
                  variant={p.featured ? "hero" : "outline"}
                  className="w-full"
                  asChild
                >
                  <Link to={WALKTHROUGH}>Get a quote</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
        <p className="mt-6 max-w-3xl text-sm text-muted-foreground">
          Equipment is paid when you approve the quote. The rest is due once the
          system is running and you&rsquo;ve signed off. Models can change with
          stock; we show you any swap first.
        </p>
      </section>

      <InstallBuilder />

      <section className="mb-20 bg-secondary/50 border-y border-border">
        <div className="container mx-auto px-4 py-14 max-w-6xl grid items-center gap-8 md:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-bold text-foreground">
              Rent or own?
            </h2>
            <p className="mt-3 text-muted-foreground">
              Lights and Sound is $995 a night. Dance Floor + Sound starts at
              $24,900. That&rsquo;s about 25 rental nights, or six months of
              Saturdays, and then it&rsquo;s yours.
            </p>
            <Button variant="outline" className="mt-5" asChild>
              <Link to="/packages/av">
                Try it for a night first <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
          <figure className="flex items-center gap-5 rounded-2xl bg-card border border-border p-5">
            <img
              src={controllerImg}
              alt="ADJ WMX1 lighting controller"
              loading="lazy"
              className="w-32 shrink-0 rounded-xl"
            />
            <figcaption className="text-muted-foreground">
              <strong className="text-foreground">
                One controller, no laptop.
              </strong>{" "}
              The same ADJ WMX1 family Jake uses on his own shows, loaded with
              your scenes.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="container mx-auto px-4 mb-20 max-w-3xl">
        <h2 className="font-display text-3xl font-bold text-foreground mb-6">
          What&rsquo;s holding your room back?
        </h2>
        <div className="border-t border-border">
          {PROBLEMS.map(([q, a]) => (
            <details key={q} className="group border-b border-border">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 text-lg font-semibold text-foreground [&::-webkit-details-marker]:hidden">
                {q}
                <ChevronDown className="w-5 h-5 shrink-0 text-primary group-open:rotate-180" />
              </summary>
              <p className="pb-5 pr-8 text-muted-foreground">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-4 mb-20 max-w-6xl">
        <h2 className="font-display text-3xl font-bold text-foreground">
          Keep it looking new
        </h2>
        <p className="mt-3 mb-8 text-muted-foreground">
          Optional monthly care, for any system we install. Parts are extra.
        </p>
        <div className="grid gap-6 md:grid-cols-3">
          {CARE_PLANS.map((c) => (
            <Card key={c.name}>
              <CardContent className="p-6">
                <h3 className="font-display text-xl font-semibold text-foreground">
                  {c.name}
                </h3>
                <p className="mt-2">
                  <span className="font-display text-3xl font-bold text-foreground">
                    {c.price}
                  </span>
                  <span className="text-muted-foreground"> a month</span>
                </p>
                <ul className="mt-4 space-y-2">
                  {c.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-3 text-sm text-muted-foreground"
                    >
                      <Check className="w-5 h-5 shrink-0 text-primary" /> {f}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-4 max-w-2xl text-center">
        <h2 className="font-display text-3xl font-bold text-foreground">
          Show us your room
        </h2>
        <p className="mt-3 mb-6 text-muted-foreground">
          The walkthrough is free. Send a few photos and your rough budget, and
          we&rsquo;ll reply within 24 hours.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Button variant="hero" size="lg" asChild>
            <Link to={WALKTHROUGH}>Book a free walkthrough</Link>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <a href="tel:+16138374488">Call 613-837-4488</a>
          </Button>
        </div>
      </section>
    </main>
    <Footer />
  </div>
);

export default InstallsPage;
