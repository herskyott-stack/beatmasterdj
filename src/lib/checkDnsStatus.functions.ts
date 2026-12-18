import { createServerFn } from "@tanstack/react-start";
import { getRequestHeader } from "@tanstack/react-start/server";
import { createClient } from "@supabase/supabase-js";

const EXPECTED_TXT_HOST = "_lovable-email.beatmasterdj.ca";
const EXPECTED_TXT_VALUE =
  "lovable_email_verify=2b7b3e1ac0252e9b68a3ddcc0625a11ef8b2c07262f0abcb12c5eb25f9657651";
const EXPECTED_NS_HOST = "notify.beatmasterdj.ca";
const EXPECTED_NS_VALUES = ["ns3.lovable.cloud.", "ns4.lovable.cloud."];

type DohAnswer = { Answer?: Array<{ data: string }> };

async function dohQuery(name: string, type: "TXT" | "NS"): Promise<DohAnswer> {
  const url = `https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(name)}&type=${type}`;
  const res = await fetch(url, { headers: { Accept: "application/dns-json" } });
  if (!res.ok) return { Answer: [] };
  return (await res.json()) as DohAnswer;
}

/** Admin-only check of the email-sending DNS records (was the check-dns-status edge function). */
export const checkDnsStatus = createServerFn({ method: "POST" }).handler(async () => {
  // Admin gate: act as the caller, so row-level security decides what they can read.
  const authHeader = getRequestHeader("Authorization") ?? "";
  const supabaseUrl =
    process.env["SUPABASE_URL"] ??
    process.env["VITE_SUPABASE_URL"] ??
    (import.meta.env.VITE_SUPABASE_URL as string | undefined);
  const supabaseKey =
    process.env["SUPABASE_PUBLISHABLE_KEY"] ??
    process.env["SUPABASE_ANON_KEY"] ??
    process.env["VITE_SUPABASE_PUBLISHABLE_KEY"] ??
    (import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined);
  if (!supabaseUrl || !supabaseKey) throw new Error("Backend connection is not configured");

  const supabase = createClient(supabaseUrl, supabaseKey, {
    global: { headers: { Authorization: authHeader } },
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const {
    data: { user },
  } = await supabase.auth.getUser(authHeader.replace(/^Bearer\s+/i, ""));
  if (!user) throw new Error("Unauthorized");

  const { data: roleRow } = await supabase
    .from("user_roles")
    .select("role")
    .eq("user_id", user.id)
    .eq("role", "admin")
    .maybeSingle();
  if (!roleRow) throw new Error("Forbidden");

  const [txtRes, nsRes] = await Promise.all([
    dohQuery(EXPECTED_TXT_HOST, "TXT"),
    dohQuery(EXPECTED_NS_HOST, "NS"),
  ]);

  const txtValues = (txtRes.Answer ?? []).map((a) => (a.data || "").replace(/^"|"$/g, ""));
  const txtOk = txtValues.some((v) => v.includes(EXPECTED_TXT_VALUE));

  const nsValues = (nsRes.Answer ?? []).map((a) => (a.data || "").toLowerCase());
  const nsFound = EXPECTED_NS_VALUES.filter((exp) => nsValues.includes(exp));
  const nsOk = nsFound.length === EXPECTED_NS_VALUES.length;

  return {
    allGreen: txtOk && nsOk,
    txt: {
      host: EXPECTED_TXT_HOST,
      expected: EXPECTED_TXT_VALUE,
      found: txtValues,
      ok: txtOk,
    },
    ns: {
      host: EXPECTED_NS_HOST,
      expected: EXPECTED_NS_VALUES.map((v) => v.replace(/\.$/, "")),
      found: nsValues.map((v) => v.replace(/\.$/, "")),
      ok: nsOk,
    },
    checkedAt: new Date().toISOString(),
  };
});
