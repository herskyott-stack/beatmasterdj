// Sends a copy of a website lead to Jake's one inbox (hersky.info -> admin -> Leads).
// Fire-and-forget: it never delays or blocks the form. keepalive lets it finish while the page is leaving.
const HUB_URL = "https://hersky.info/api/public/lead-intake";

export const copyLeadToHub = (lead: {
  name: string;
  email: string;
  phone?: string | null | undefined;
  business?: string | null | undefined;
  /** Lines of detail; empty ones are dropped. */
  details: Array<string | null | undefined | false>;
}): void => {
  if (typeof window === "undefined") return;
  // Only the real site: previews and local runs must not fill the inbox.
  if (!/(^|\.)beatmasterdj\.ca$/.test(window.location.hostname)) return;
  const message = lead.details.filter(Boolean).join("\n").trim().slice(0, 2000) || "Website inquiry";
  void fetch(HUB_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      source_site: "beatmasterdj",
      name: lead.name.slice(0, 120),
      email: lead.email,
      phone: (lead.phone ?? "").slice(0, 40),
      industry: (lead.business ?? "").slice(0, 120),
      message,
    }),
    keepalive: true,
  }).catch(() => {});
};
