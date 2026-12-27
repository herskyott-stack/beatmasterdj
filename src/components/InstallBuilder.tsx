import { useEffect, useRef, useState } from "react";
import { Check, Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "@/lib/router-compat";
import { cn } from "@/lib/utils";
import {
  BUILD_BASE,
  BUILD_ITEMS,
  BUILD_PERKS,
  type BuildLevel,
  makeBuild,
  priceBuild,
} from "@/lib/bookingCatalog";

/** The contact form reads the finished build from here. */
export const BUILD_NOTE_KEY = "av-build";

const money = (n: number) => `$${n.toLocaleString("en-CA")}`;

const QUALITY: { id: BuildLevel; label: string; text: string }[] = [
  {
    id: "budget",
    label: "Budget",
    text: "Big Dipper and entry gear. Lowest price, simpler looks.",
  },
  {
    id: "club",
    label: "Club",
    text: "Mostly Chauvet. Built for busy weekends.",
  },
  {
    id: "pro",
    label: "Pro",
    text: "The brightest gear with the most control.",
  },
];

const STARTS: { label: string; counts: Record<string, number> }[] = [
  { label: "Small bar", counts: { movers: 2, pars: 4, haze: 1 } },
  {
    label: "Dance floor",
    counts: { movers: 4, pars: 4, bars: 4, lasers: 1, haze: 1 },
  },
  {
    label: "Full club",
    counts: {
      movers: 8,
      pars: 8,
      bars: 6,
      tubes: 8,
      lasers: 2,
      strobes: 2,
      co2: 2,
      haze: 1,
      sound: 1,
    },
  },
];

const InstallBuilder = () => {
  const navigate = useNavigate();
  const [level, setLevel] = useState<BuildLevel | null>("club");
  const [build, setBuild] = useState(() =>
    makeBuild(STARTS[0]!.counts, "club"),
  );
  const listRef = useRef<HTMLDivElement>(null);
  const [floating, setFloating] = useState(false);
  // The page shell clips sideways scroll, which turns off CSS sticky, so the total floats by hand
  // while the list is on screen and settles into place after it.
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const update = () => {
      const box = list.getBoundingClientRect();
      setFloating(
        box.top < window.innerHeight * 0.6 &&
          box.bottom > window.innerHeight - 40,
      );
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  const { lines, co2Kit, total } = priceBuild(build);
  const has = (id: string) => (build[id]?.count ?? 0) > 0;
  const earned = BUILD_PERKS.filter((p) => total >= p.at).at(-1);
  const next = BUILD_PERKS.find((p) => total < p.at);

  const pickLevel = (l: BuildLevel) => {
    setLevel(l);
    setBuild((b) =>
      makeBuild(
        Object.fromEntries(Object.entries(b).map(([k, v]) => [k, v.count])),
        l,
      ),
    );
  };
  const setCount = (id: string, count: number) =>
    setBuild((b) => ({ ...b, [id]: { option: b[id]!.option, count } }));
  const setOption = (id: string, option: string) => {
    setLevel(null);
    setBuild((b) => ({ ...b, [id]: { count: b[id]!.count, option } }));
  };

  const send = () => {
    const note = [
      "My custom build:",
      ...lines.map(
        (l) => `- ${l.count} x ${l.option} (${l.name}): ${money(l.total)}`,
      ),
      ...(co2Kit ? [`- CO2 safety kit: ${money(co2Kit)}`] : []),
      `- Controller, programming and lessons: ${money(BUILD_BASE)}`,
      `Estimate: ${money(total)}`,
      "",
      "My venue and address: ",
      "Ceiling height, if you know it: ",
    ].join("\n");
    try {
      sessionStorage.setItem(BUILD_NOTE_KEY, note);
    } catch {
      // Storage can be blocked; the form still opens.
    }
    navigate("/contact?for=build");
  };

  return (
    <section
      id="build"
      className="container mx-auto px-4 mb-20 max-w-6xl scroll-mt-28"
    >
      <h2 className="font-display text-3xl font-bold text-foreground">
        Build your own
      </h2>
      <p className="mt-3 max-w-2xl text-muted-foreground">
        Pick what you want and how many. Every price is per light, mounted,
        wireless and programmed.
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-2">
        <span className="mr-1 text-foreground font-semibold">Start from</span>
        {STARTS.map((s) => (
          <button
            key={s.label}
            type="button"
            onClick={() => setBuild(makeBuild(s.counts, level ?? "club"))}
            className="min-h-12 rounded-full border border-border bg-card px-4 text-foreground hover:border-primary"
          >
            {s.label}
          </button>
        ))}
      </div>

      <div
        role="group"
        aria-label="Quality for the whole build"
        className="mt-6 grid gap-3 sm:grid-cols-3"
      >
        {QUALITY.map((q) => (
          <button
            key={q.id}
            type="button"
            aria-pressed={level === q.id}
            onClick={() => pickLevel(q.id)}
            className={cn(
              "rounded-xl border p-4 text-left",
              level === q.id
                ? "border-primary bg-primary/10 ring-1 ring-primary"
                : "border-border bg-card hover:border-primary",
            )}
          >
            <span className="block font-display text-xl font-semibold text-foreground">
              {q.label}
            </span>
            <span className="mt-1 block text-sm text-muted-foreground">
              {q.text}
            </span>
          </button>
        ))}
      </div>
      <p className="mt-3 text-sm text-muted-foreground">
        You can also mix: change the model on any line below.
      </p>

      <div
        ref={listRef}
        className="mt-8 grid gap-8 lg:grid-cols-[1fr_20rem] lg:items-start"
      >
        <ul className="border-t border-border">
          {BUILD_ITEMS.map((item) => {
            const pick = build[item.id]!;
            const option = item.options.find((o) => o.id === pick.option)!;
            return (
              <li key={item.id} className="border-b border-border py-5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h3 className="font-display text-lg font-semibold text-foreground">
                      {item.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">{item.what}</p>
                  </div>
                  <div className="flex shrink-0 items-center rounded-full border border-border bg-card">
                    <button
                      type="button"
                      aria-label={`Fewer: ${item.name}`}
                      disabled={pick.count === 0}
                      onClick={() => setCount(item.id, pick.count - 1)}
                      className="flex h-12 w-12 items-center justify-center rounded-full text-primary disabled:opacity-30"
                    >
                      <Minus className="h-5 w-5" />
                    </button>
                    <span
                      aria-live="polite"
                      className="w-7 text-center text-lg font-semibold tabular-nums text-foreground"
                    >
                      {pick.count}
                    </span>
                    <button
                      type="button"
                      aria-label={`More: ${item.name}`}
                      disabled={pick.count >= item.max}
                      onClick={() => setCount(item.id, pick.count + 1)}
                      className="flex h-12 w-12 items-center justify-center rounded-full text-primary disabled:opacity-30"
                    >
                      <Plus className="h-5 w-5" />
                    </button>
                  </div>
                </div>
                {pick.count > 0 && (
                  <div className="mt-3">
                    <select
                      aria-label={`Model: ${item.name}`}
                      value={pick.option}
                      onChange={(e) => setOption(item.id, e.target.value)}
                      className="min-h-12 w-full rounded-lg border border-border bg-muted px-3 text-foreground"
                    >
                      {item.options.map((o) => (
                        <option key={o.id} value={o.id}>
                          {`${o.name}, ${money(o.price)}`}
                        </option>
                      ))}
                    </select>
                    <p className="mt-2 flex justify-between gap-4 text-sm text-muted-foreground">
                      <span>{option.note}</span>
                      <span className="font-semibold tabular-nums text-foreground">
                        {money(option.price * pick.count)}
                      </span>
                    </p>
                  </div>
                )}
              </li>
            );
          })}
        </ul>

        <div className="rounded-2xl border border-primary/40 bg-card p-6">
          <h3 className="font-display text-xl font-semibold text-foreground">
            Every build comes with
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            {[
              "Lights mounted with safety cables",
              "Wireless DMX and a touch controller",
              "A light show programmed for your room",
              "Lessons, so your staff can run it",
              "Jake there for your first big night",
            ].map((t) => (
              <li key={t} className="flex gap-3">
                <Check className="h-5 w-5 shrink-0 text-primary" /> {t}
              </li>
            ))}
          </ul>
          <p className="mt-3 flex justify-between text-sm text-foreground">
            <span>Included base</span>
            <span className="font-semibold">{money(BUILD_BASE)}</span>
          </p>
          {co2Kit > 0 && (
            <div className="mt-3 text-sm">
              <p className="flex justify-between text-foreground">
                <span>CO₂ safety kit</span>
                <span className="font-semibold">{money(co2Kit)}</span>
              </p>
              <p className="mt-1 text-muted-foreground">
                Gas alarms, hoses, tank straps and signs. You rent the gas
                tanks, and your ventilation has to pass our check before we
                install jets.
              </p>
            </div>
          )}
          {(has("movers") || has("lasers")) && !has("haze") && (
            <p className="mt-3 rounded-lg bg-muted p-3 text-sm text-foreground">
              Beams and lasers barely show in clear air. Add a haze machine.
            </p>
          )}
          {earned && (
            <p className="mt-4 rounded-lg bg-primary/10 p-3 text-sm text-foreground">
              <strong>Included free:</strong> {earned.perk}.
            </p>
          )}
          {next && (
            <p className="mt-3 text-sm text-muted-foreground">
              Add {money(next.at - total)} to get:{" "}
              {next.perk.charAt(0).toLowerCase() + next.perk.slice(1)}.
            </p>
          )}
          <p className="mt-4 border-t border-border pt-4 text-sm text-muted-foreground">
            <strong className="text-foreground">Power is separate.</strong> If
            you need new outlets or circuits, a licensed electrician has to add
            them. You hire and pay them directly.
          </p>
        </div>
      </div>

      <div className="mt-6 h-[5.5rem]">
        <div
          className={cn(
            "border-border bg-background px-4 py-3",
            floating
              ? "fixed inset-x-0 bottom-0 z-30 border-t shadow-lg"
              : "rounded-2xl border",
          )}
        >
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
            <p aria-live="polite">
              <span className="block text-sm text-muted-foreground">
                Your estimate
              </span>
              <span className="font-display text-3xl font-bold tabular-nums text-foreground">
                {money(total)}
              </span>
            </p>
            <Button
              variant="hero"
              size="lg"
              onClick={send}
              disabled={lines.length === 0}
            >
              Send my build
            </Button>
          </div>
        </div>
      </div>
      <p className="mt-3 max-w-3xl text-sm text-muted-foreground">
        This is an estimate. Your written quote comes after a free walkthrough
        and shows any tax or lift rental. We only install gear with a Canadian
        electrical approval mark, and swap any model that doesn&rsquo;t have
        one.
      </p>
    </section>
  );
};

export default InstallBuilder;
