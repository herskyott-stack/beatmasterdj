// Server-only helpers behind the phone app's booking checkout.
// The deposit is always computed here from the catalogue, never taken from the caller.
import { BOOKING_ADDONS, bookingTotals, findPackage } from "./bookingCatalog";

export type CheckoutRequest = {
  packageId: string;
  addonIds: string[];
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  eventDate: string;
  eventTime?: string | undefined;
  eventLocation: string;
  eventType?: string | undefined;
  notes?: string | undefined;
  signature: string;
};

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export function priceBooking(packageId: string, addonIds: string[]) {
  const found = findPackage(packageId);
  if (!found) return null;
  const addons = [...new Set(addonIds)].map((id) => BOOKING_ADDONS.find((a) => a.id === id));
  if (addons.some((a) => !a)) return null;
  const chosen = addons.filter((a) => a !== undefined);
  const subtotal = found.pkg.priceNum + chosen.reduce((sum, a) => sum + a.price, 0);
  return { ...found, addons: chosen, totals: bookingTotals(subtotal) };
}

/** The numbered details the DJ receives by email: the same fields the website checkout sends. */
export function buildBookingPayload(req: CheckoutRequest, priced: NonNullable<ReturnType<typeof priceBooking>>) {
  const { pkg, category, addons, totals } = priced;
  const payload: Record<string, string> = {
    "1. First Name": req.firstName,
    "2. Last Name": req.lastName,
    "3. Email Address": req.email,
    "4. Phone Number": req.phone,
    "5. Event Date": req.eventDate,
    "6. Event Time": req.eventTime || "TBD",
    "7. Event Location": req.eventLocation,
    "8. Event Type": req.eventType || cap(category),
    "9. Package Category": cap(category),
    "10. Package Name": pkg.name,
    "11. Package Price": `$${pkg.priceNum}`,
    "12. Package Includes": pkg.features.join(" | "),
    "13. Add-ons Selected": addons.length ? addons.map((a) => `${a.name} ($${a.price})`).join(" | ") : "None",
  };
  if (addons.length) payload["14. Add-ons Total"] = `$${addons.reduce((s, a) => s + a.price, 0)}`;
  payload["15. Subtotal"] = `$${totals.subtotal.toFixed(2)}`;
  payload["16. HST (13%)"] = `$${totals.hst.toFixed(2)}`;
  payload["17. Total Amount"] = `$${totals.total.toFixed(2)}`;
  payload["18. Deposit Required (50%)"] = `$${totals.deposit.toFixed(2)}`;
  payload["19. Balance Due on Event Day"] = `$${totals.balance.toFixed(2)}`;
  payload["20. Contract Signed"] = "Yes";
  payload["21. Digital Signature"] = req.signature;
  payload["22. Signature Date"] = new Date().toLocaleDateString("en-CA");
  payload["23. Customer Notes/Messages"] = req.notes || "None provided";
  payload["Booked From"] = "Beatmaster DJ phone app";
  return payload;
}

/** Calls one of the project's existing payment functions, which hold the Stripe key. */
export async function callPaymentFunction(name: "create-payment" | "verify-booking-payment", body: unknown) {
  const url = process.env["SUPABASE_URL"];
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
  if (!url || !key) throw new Error("Missing SUPABASE_URL or SUPABASE_PUBLISHABLE_KEY");
  const res = await fetch(`${url}/functions/v1/${name}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", apikey: key, Authorization: `Bearer ${key}` },
    body: JSON.stringify(body),
  });
  const json = (await res.json().catch(() => null)) as Record<string, unknown> | null;
  if (!res.ok || !json) {
    console.error(`[booking] ${name} failed`, res.status, json?.["error"]);
    return null;
  }
  return json;
}

/** Counts this caller's attempts in the current window; true while under the limit. */
export async function underRateLimit(request: Request, scope: string, max: number, windowSeconds: number) {
  const ip =
    request.headers.get("cf-connecting-ip") ??
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown";
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data, error } = await supabaseAdmin.rpc("bump_api_rate_limit", {
    p_bucket: `${scope}:${ip}`,
    p_window_seconds: windowSeconds,
  });
  if (error) throw error;
  return (data ?? 0) <= max;
}
