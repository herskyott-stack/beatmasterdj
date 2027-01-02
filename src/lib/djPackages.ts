// DJ package catalogue + admin lead pricing math + email draft templates.
// Prices are the site's flat-fee package prices (no tax added) — do not change
// them here without changing the public packages pages to match.

import { promosActive } from "@/lib/promos";

export type DjPackage = {
  id: string;
  group: "Wedding" | "Corporate";
  name: string;
  price: number;
  note?: string;
};

export const DJ_PACKAGES: DjPackage[] = [
  { id: "wedding-essential", group: "Wedding", name: "Essential", price: 2034, note: "Reception only — the Essential package does not include ceremony coverage." },
  { id: "wedding-classic", group: "Wedding", name: "Classic", price: 2825, note: "Includes ceremony and reception coverage." },
  { id: "wedding-premium", group: "Wedding", name: "Premium", price: 3955, note: "Includes ceremony, cocktail hour, and reception coverage." },
  { id: "wedding-ultimate", group: "Wedding", name: "Ultimate", price: 5650 },
  { id: "corporate-starter", group: "Corporate", name: "Starter", price: 2034 },
  { id: "corporate-professional", group: "Corporate", name: "Professional", price: 3164 },
  { id: "corporate-executive", group: "Corporate", name: "Executive", price: 3955 },
  { id: "corporate-enterprise", group: "Corporate", name: "Enterprise", price: 5650 },
];

// Flat-fee pricing: no tax is added on top.
export const HST_RATE = 0;

export type LeadPricing = {
  packagePrice: number;
  customTotal: number | null;
  discountPct: number;
  depositPct: number;
};

export type ComputedTotals = {
  base: number;
  discountAmount: number;
  subtotal: number;
  hst: number;
  total: number;
  depositDue: number;
  balance: number;
};

const round2 = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100;

export function computeTotals(p: LeadPricing): ComputedTotals {
  const base = p.customTotal != null && p.customTotal > 0 ? p.customTotal : p.packagePrice;
  const discountAmount = round2((base * p.discountPct) / 100);
  const subtotal = round2(base - discountAmount);
  const hst = round2(subtotal * HST_RATE);
  const total = round2(subtotal + hst);
  const depositDue = round2((total * p.depositPct) / 100);
  const balance = round2(total - depositDue);
  return { base, discountAmount, subtotal, hst, total, depositDue, balance };
}

export const PROMO_CODES: Record<string, { discountPct: number; label: string }> = {
  FIRST15: { discountPct: 15, label: "15% off — first event booking" },
  RETURN20: { discountPct: 20, label: "20% off — second / returning event booking" },
};

/** Codes only cover deposits made before PROMOS_END, so an expired code gives no discount. */
export function discountForPromo(code?: string | null, now = Date.now()): number {
  if (!code || !promosActive(now)) return 0;
  return PROMO_CODES[code.trim().toUpperCase()]?.discountPct ?? 0;
}

export const money = (n: number) =>
  n.toLocaleString("en-CA", { style: "currency", currency: "CAD" });

export type LeadLike = {
  name: string;
  email: string;
  phone?: string | null;
  message?: string | null;
  service_interest?: string | null;
  metadata?: Record<string, unknown> | null;
};

export type EmailDraftKey =
  | "thankyou"
  | "followup1"
  | "followup2"
  | "confirmation"
  | "invoice"
  | "deposit"
  | "balance"
  | "review";

export const EMAIL_DRAFT_LABELS: Record<EmailDraftKey, string> = {
  thankyou: "1 · Inquiry thank-you / first reply",
  followup1: "2 · Follow-up after 3 days",
  followup2: "3 · Last follow-up after 10 days",
  confirmation: "4 · Confirmation",
  invoice: "5 · Invoice",
  deposit: "6 · Deposit received — date secured",
  balance: "7 · Balance reminder",
  review: "8 · Thank you and review, after the event",
};

const SIGN_OFF = `\n\nJake\nBeatmaster DJ\n613-837-4488\nbeatmasterdj.ca`;
const DAY_MS = 86_400_000;

/**
 * Why a follow-up should not go out, or null when it is fine.
 * Canada's email law (CASL) lets us follow up on an inquiry for about 6 months (180 days here, to be safe).
 */
export function followupBlocked(
  key: EmailDraftKey,
  lead: { created_at: string; metadata?: Record<string, unknown> | null },
  now = Date.now(),
): string | null {
  const md = lead.metadata ?? {};
  const status = md["status"];
  const sent = (md["emails_sent"] ?? {}) as Record<string, string>;
  const age = now - new Date(lead.created_at).getTime();

  if (key === "review") {
    if (status !== "Booked") return "Only for booked clients, after their event.";
    const date = typeof md["event_date"] === "string" ? Date.parse(`${md["event_date"]}T23:59:59`) : NaN;
    if (!Number.isNaN(date) && now < date) return "Their event hasn't happened yet.";
    return null;
  }
  if (key !== "followup1" && key !== "followup2") return null;

  if (status === "Lost") return "They said no or booked someone else. Don't email them again.";
  if (status === "Booked" || status === "Confirmed") return "They're already booked.";
  const date = typeof md["event_date"] === "string" ? Date.parse(`${md["event_date"]}T23:59:59`) : NaN;
  if (!Number.isNaN(date) && now > date) return "Their event date has passed.";
  if (age > 180 * DAY_MS) return "This inquiry is over 6 months old, so the law no longer lets you follow up.";
  if (sent[key]) return "You already sent this one.";
  if (key === "followup1" && sent["followup2"]) return "You already sent the last follow-up.";
  if (key === "followup1" && age < 3 * DAY_MS) return "Too soon. Wait 3 days after they wrote.";
  if (key === "followup2") {
    if (!sent["followup1"]) return "Send the first follow-up before this one.";
    if (now - new Date(sent["followup1"]).getTime() < 7 * DAY_MS) return "Too soon. Wait 7 days after the first follow-up.";
  }
  return null;
}

function firstName(name: string) {
  return name.trim().split(/\s+/)[0] || "there";
}

function eventLine(lead: LeadLike): string {
  const md = (lead.metadata ?? {}) as Record<string, unknown>;
  const bits: string[] = [];
  const eventType = md["event_type"];
  const eventDate = md["event_date"];
  if (typeof eventType === "string" && eventType) bits.push(eventType);
  if (typeof eventDate === "string" && eventDate) bits.push(`on ${eventDate}`);
  return bits.length ? ` (${bits.join(" ")})` : "";
}

export function buildEmailDraft(
  key: EmailDraftKey,
  lead: LeadLike,
  pkg: DjPackage | null,
  pricing: LeadPricing,
): { subject: string; body: string } {
  const t = computeTotals(pricing);
  const hi = `Hi ${firstName(lead.name)},`;
  const pkgName = pkg ? `${pkg.group} — ${pkg.name} package` : "your event package";
  const pkgNote = pkg?.note ? `\n\nPackage note: ${pkg.note}` : "";
  const sign = `\n\nThanks,\nJake Hersky — DJ Hersky / Beatmaster DJ\n(613) 837-4488 · hersky.ott@gmail.com · beatmasterdj.ca`;

  switch (key) {
    case "thankyou":
      return {
        subject: "Thanks for your inquiry — Beatmaster DJ",
        body: `${hi}\n\nThanks for reaching out about your event${eventLine(lead)} — I got your message and I'll get back to you within 24 hours with availability and a personalized quote.\n\nIf your date is coming up fast, feel free to call or text me at (613) 837-4488 and I'll jump on it right away.${sign}`,
      };
    case "followup1":
      return {
        subject: "Still looking for a DJ?",
        body: `${hi}\n\nIt's Jake from Beatmaster DJ. Just checking in about your event${eventLine(lead)}. Are you still looking for a DJ?\n\nIf you are, send me your date and venue and I'll tell you if I'm free. You'd get me on the day, never a substitute, and the price on the site is the full price.\n\nIf you already found someone, no worries. Just let me know and I won't bug you again.${SIGN_OFF}`,
      };
    case "followup2":
      return {
        subject: "Last check about your date",
        body: `${hi}\n\nI don't want to fill your inbox, so this is my last note about your event${eventLine(lead)}.\n\nIf you still need a DJ, reply with your date and I'll check it for you. If not, I hope you have a great night.${SIGN_OFF}`,
      };
    case "review":
      return {
        subject: "Thank you for having me",
        body: `${hi}\n\nThank you for having me at your event. I hope you had a great night.\n\nIf you have a minute, an honest Google review really helps other people find me:\nhttps://share.google/6XYmNKt9sWG9diOwt\n\nAnd if anything could have been better, just reply and tell me.${SIGN_OFF}`,
      };
    case "confirmation":
      return {
        subject: "Your event details — next steps",
        body: `${hi}\n\nGreat news — your date is available, and I'd love to DJ your event${eventLine(lead)}.\n\nHere's what we discussed:\n• Package: ${pkgName} — ${money(t.base)}${pricing.discountPct > 0 ? `\n• Discount: ${pricing.discountPct}% (−${money(t.discountAmount)})` : ""}\n• Total: ${money(t.total)}\n• Deposit to secure your date: ${money(t.depositDue)} (${pricing.depositPct}% of total)${pkgNote}\n\nI'll send the invoice with the full breakdown next. Once the deposit lands, your date is locked in and nobody else can book it.${sign}`,
      };
    case "invoice":
      return {
        subject: `Invoice — ${pkgName} — Beatmaster DJ`,
        body: `${hi}\n\nHere's the full breakdown for your event${eventLine(lead)}:\n\nINVOICE\n• Package: ${pkgName}\n• Package price: ${money(t.base)}${pricing.discountPct > 0 ? `\n• Discount (${pricing.discountPct}%): −${money(t.discountAmount)}\n• Discounted subtotal: ${money(t.subtotal)}` : `\n• Subtotal: ${money(t.subtotal)}`}\n• TOTAL: ${money(t.total)}\n• Deposit due now (${pricing.depositPct}%): ${money(t.depositDue)}\n• Balance (due before your event): ${money(t.balance)}${pkgNote}\n\nE-transfer works best — send the deposit to hersky.ott@gmail.com and reply to this email so I can match it and confirm your date is secured. Any questions, just reply here.${sign}`,
      };
    case "deposit":
      return {
        subject: "Deposit received — your date is secured 🎉",
        body: `${hi}\n\nYour deposit of ${money(t.depositDue)} is in — thank you! Your date${eventLine(lead)} is officially secured and off the market.\n\nRemaining balance: ${money(t.balance)} (due before your event — I'll send a reminder closer to the day).${pkgNote}\n\nBetween now and your event, send me your must-play songs, do-not-play list, and any announcements you'd like me to make. Can't wait.${sign}`,
      };
    case "balance":
      return {
        subject: "Quick reminder — balance for your event",
        body: `${hi}\n\nJust a friendly reminder that the remaining balance for your event${eventLine(lead)} is ${money(t.balance)}, due before your event day.\n\n• Total: ${money(t.total)}\n• Deposit paid: ${money(t.depositDue)}\n• Balance remaining: ${money(t.balance)}\n\nE-transfer to hersky.ott@gmail.com works great. Once it's in, you're all set — just show up and enjoy your night.${sign}`,
      };
  }
}
