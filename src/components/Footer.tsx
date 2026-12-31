import { Instagram, Phone, Mail, MapPin } from "lucide-react";
import { Link } from "@/lib/router-compat";
import { HerskyFamily } from "@/components/HerskyFamily";

const linkCls = "inline-flex min-h-11 items-center text-[0.9375rem] text-muted-foreground hover:text-foreground underline-offset-4 hover:underline";

const COLUMNS = [
  {
    title: "Weddings & events",
    links: [
      { label: "Wedding packages", href: "/packages/weddings" },
      { label: "Corporate events", href: "/packages/corporate" },
      { label: "Private parties", href: "/packages/private" },
      { label: "School events", href: "/packages/schools" },
      { label: "Festival & Party Nights", href: "/packages/edm" },
    ],
  },
  {
    title: "Beatmaster DJ",
    links: [
      { label: "Check your date", href: "/book" },
      { label: "About Jake", href: "/about" },
      { label: "DJ mentorship", href: "/mentorship" },
      { label: "Contact", href: "/contact" },
      { label: "Blog", href: "/blog" },
    ],
  },
];

/** djOnly leaves out Jake's other businesses and DJ mentorship: this site sells DJ bookings. */
const Footer = ({ djOnly = false }: { djOnly?: boolean }) => (
  <footer id="site-footer" className="band-dark">
    <div className="container mx-auto px-5 py-14 md:py-20 max-w-6xl">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <Link to="/" className="font-display text-2xl text-foreground">Beatmaster DJ</Link>
          <p className="mt-3 text-[0.9375rem]">
            Jake Hersky — the same DJ at every event, never a substitute. Wedding DJ for Ottawa &amp; Gatineau, bilingual EN/FR.
          </p>
          <a
            href="https://www.instagram.com/beatmasterdj.ca/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram @beatmasterdj.ca"
            className="mt-4 inline-flex w-12 h-12 rounded-full border border-border items-center justify-center text-foreground hover:border-foreground"
          >
            <Instagram className="w-5 h-5" />
          </a>
        </div>

        {COLUMNS.map((col) => (
          <div key={col.title}>
            <h2 className="font-sans text-sm font-semibold uppercase tracking-[0.14em] text-foreground mb-3">{col.title}</h2>
            <ul>
              {col.links.filter((l) => !djOnly || l.href !== "/mentorship").map((l) => (
                <li key={l.href}>
                  <Link to={l.href} className={linkCls}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h2 className="font-sans text-sm font-semibold uppercase tracking-[0.14em] text-foreground mb-3">Contact</h2>
          <ul>
            <li>
              <a href="tel:+16138374488" className={linkCls}><Phone className="w-4 h-4 mr-2" aria-hidden="true" />(613) 837-4488</a>
            </li>
            <li>
              <a href="mailto:hersky.ott@gmail.com" className={linkCls}><Mail className="w-4 h-4 mr-2" aria-hidden="true" />hersky.ott@gmail.com</a>
            </li>
            <li className="flex items-center min-h-11 text-[0.9375rem] text-muted-foreground">
              <MapPin className="w-4 h-4 mr-2" aria-hidden="true" />Ottawa &amp; Gatineau
            </li>
          </ul>
        </div>
      </div>

      {djOnly ? null : <HerskyFamily />}

      <div className="mt-12 pt-6 border-t border-border flex flex-col md:flex-row md:items-center justify-between gap-3">
        <p className="text-sm">© {new Date().getFullYear()} Beatmaster DJ. All rights reserved.</p>
        <nav aria-label="Legal" className="flex flex-wrap gap-x-6">
          <Link to="/privacy" className={linkCls}>Privacy</Link>
          <Link to="/terms" className={linkCls}>Terms</Link>
          <Link to="/cookies" className={linkCls}>Cookies</Link>
        </nav>
      </div>
    </div>
  </footer>
);

export default Footer;
