import { useEffect, useState } from "react";

// Links this site to Jake's other sites. hersky.info owns the list
// (src/lib/ecosystem.ts there, served at /api/public/ecosystem): edit it there and
// every site updates. The copy below is what shows if the hub can't be reached.
type Site = { id: string; name: string; tagline: string; url: string };

const SELF = "beatmaster";
const HUB = "https://hersky.info/api/public/ecosystem";
const BAKED: Site[] = [
  { id: "hersky", name: "HERSKY", tagline: "Everything Jake builds", url: "https://hersky.info/" },
  { id: "beatmaster", name: "Beatmaster DJ", tagline: "Weddings & events", url: "https://beatmasterdj.ca/" },
  { id: "bassment", name: "BASSMENT 613", tagline: "Ottawa music marketplace", url: "https://thecapitaltea.ca/" },
  { id: "commandwell", name: "CommandWell", tagline: "Smart home & permanent LED", url: "https://hersky.info/examples/commandwell" },
  { id: "lumument", name: "LUMUMENT", tagline: "Architectural lighting", url: "https://hersky.info/examples/lumument" },
  { id: "webdesign", name: "Web Design", tagline: "Get a site built", url: "https://hersky.info/web-design" },
  { id: "vj", name: "Logo Pulse VJ", tagline: "Live visuals app", url: "https://hersky.info/vj" },
  { id: "airstrings", name: "Air Strings", tagline: "Play music in the air", url: "https://herskyott-stack.github.io/air-strings/" },
  { id: "games", name: "HERSKY Games", tagline: "Free browser games", url: "https://hersky.info/games/index.html" },
];

function isSite(v: unknown): v is Site {
  const s = v as Site | null;
  return (
    !!s &&
    [s.id, s.name, s.tagline, s.url].every((x) => typeof x === "string" && x.length < 200) &&
    s.url.startsWith("https://")
  );
}

/** Tells the receiving site where the visitor came from. */
function withRef(url: string) {
  const u = new URL(url);
  u.searchParams.set("ref", SELF);
  return u.href;
}

export function HerskyFamily() {
  const [sites, setSites] = useState(BAKED);

  useEffect(() => {
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), 5000);
    fetch(HUB, { signal: ctl.signal, credentials: "omit" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { sites?: unknown } | null) => {
        const list = Array.isArray(d?.sites) ? d.sites.filter(isSite) : [];
        if (list.length) setSites(list);
      })
      .catch(() => {
        // Hub unreachable: the baked list stays.
      })
      .finally(() => clearTimeout(timer));
    return () => {
      clearTimeout(timer);
      ctl.abort();
    };
  }, []);

  return (
    <nav aria-label="More from Jake Hersky" className="mt-10 text-muted-foreground">
      <p className="text-sm font-semibold">More from Jake Hersky</p>
      <ul className="mt-1 flex flex-wrap gap-x-5">
        {sites
          .filter((s) => s.id !== SELF)
          .map((s) => (
            <li key={s.id}>
              <a
                href={withRef(s.url)}
                target="_blank"
                rel="noopener"
                title={s.tagline}
                className="inline-flex min-h-[44px] items-center text-sm underline-offset-4 hover:underline"
              >
                {s.name}
              </a>
            </li>
          ))}
      </ul>
    </nav>
  );
}
