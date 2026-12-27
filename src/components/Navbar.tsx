import { Menu, X, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { Link } from "@/lib/router-compat";
import { useAdminCheck } from "@/hooks/useAdminCheck";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/packages/weddings", label: "Weddings" },
  { href: "/#packages", label: "Packages" },
  { href: "/#reviews", label: "Reviews" },
  { href: "/packages/corporate", label: "Corporate" },
];

const moreLinks = [
  { href: "/about", label: "About Jake" },
  { href: "/packages/private", label: "Private parties" },
  { href: "/packages/av", label: "AV & lighting" },
  { href: "/installs", label: "Club & bar installs" },
  { href: "/mentorship", label: "DJ mentorship" },
  { href: "/contact", label: "Contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { isAdmin } = useAdminCheck();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the menu is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const close = () => setIsOpen(false);

  return (
    <>
      <nav
        aria-label="Main"
        className={cn(
          "fixed top-0 left-0 right-0 z-50 bg-background/95 transition-shadow duration-200",
          scrolled || isOpen ? "border-b border-border shadow-xs" : "border-b border-transparent"
        )}
      >
        <div className="container mx-auto px-4 xl:px-6">
          <div className="flex items-center justify-between gap-3 h-16 md:h-[72px]">
            <Link to="/" className="flex items-center min-h-[48px] shrink-0" onClick={close}>
              <span className="font-display text-xl md:text-2xl font-semibold text-foreground whitespace-nowrap">
                Beatmaster DJ
              </span>
            </Link>

            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="px-3 py-3 text-[0.9375rem] font-medium text-foreground/80 hover:text-primary transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              {isAdmin && (
                <Link to="/admin" className="flex items-center gap-1.5 px-3 py-3 text-sm text-primary">
                  <ShieldCheck className="h-4 w-4" /> Admin
                </Link>
              )}
            </div>

            <div className="flex items-center gap-2">
              <Button variant="hero" className="h-12 px-4 sm:px-6" asChild>
                <Link to="/book" onClick={close}>Check your date</Link>
              </Button>
              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label={isOpen ? "Close menu" : "Open menu"}
                aria-expanded={isOpen}
                aria-controls="site-menu"
                className="w-12 h-12"
                onClick={() => setIsOpen(!isOpen)}
              >
                {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {isOpen && (
        <div id="site-menu" className="fixed inset-0 z-40 bg-background">
          <div className="h-full overflow-y-auto pt-20 pb-10 px-5 flex flex-col max-w-lg mx-auto">
            <nav aria-label="Menu" className="flex flex-col">
              {[...navLinks, ...moreLinks].map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={close}
                  className="menu-link-in flex items-center min-h-[52px] border-b border-border font-display text-2xl text-foreground"
                >
                  {link.label}
                </Link>
              ))}
              {isAdmin && (
                <Link to="/admin" onClick={close} className="flex items-center gap-2 min-h-[48px] text-primary">
                  <ShieldCheck className="h-4 w-4" /> Admin Portal
                </Link>
              )}
            </nav>
            <div className="mt-8 space-y-3">
              <Button variant="hero" size="lg" className="w-full" asChild>
                <Link to="/book" onClick={close}>Check your date</Link>
              </Button>
              <Button variant="outline" size="lg" className="w-full" asChild>
                <a href="tel:+16138374488">Call 613-837-4488</a>
              </Button>
              <p className="text-center text-sm">Ottawa &amp; Gatineau · Bilingual EN/FR</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
