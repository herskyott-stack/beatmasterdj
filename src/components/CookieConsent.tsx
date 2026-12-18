import { useEffect, useState } from "react";
import { Link } from "@/lib/router-compat";

const KEY = "beatmaster-cookie-consent";

/**
 * Cookie consent banner (PIPEDA / Quebec Law 25 friendly).
 * Shows once until the visitor accepts or declines.
 */
const CookieConsent = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!window.localStorage.getItem(KEY)) setVisible(true);
    } catch {
      setVisible(true);
    }
  }, []);

  if (!visible) return null;

  const choose = (choice: "accepted" | "declined") => {
    try {
      window.localStorage.setItem(
        KEY,
        JSON.stringify({ choice, at: new Date().toISOString() })
      );
    } catch {
      /* storage unavailable — banner simply hides for this session */
    }
    setVisible(false);
  };

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Cookie consent"
      className="fixed inset-x-4 bottom-4 z-[90] mx-auto max-w-2xl rounded-2xl border border-border bg-card p-5 shadow-2xl backdrop-blur-sm"
    >
      <p className="text-sm leading-relaxed text-foreground">
        <strong className="font-semibold text-foreground">A quick word on cookies.</strong>{" "}
        We use a small number of cookies to keep the booking flow, client portal
        login, and secure checkout working. Nothing extra loads until you say yes.{" "}
        <Link to="/cookies" className="text-primary underline hover:brightness-110">
          Cookie policy
        </Link>
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => choose("accepted")}
          className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-foreground transition hover:brightness-110"
        >
          Accept
        </button>
        <button
          type="button"
          onClick={() => choose("declined")}
          className="rounded-full border border-border bg-muted px-5 py-2 text-sm font-semibold text-foreground transition hover:border-border"
        >
          Decline
        </button>
      </div>
    </div>
  );
};

export default CookieConsent;
