import "server-only";

/**
 * Waitlist storage in Google Sheets, with no database to run. Two ways (setup: google-sheets/README.md):
 *
 * 1. Google Form (simplest): GOOGLE_FORM_PREFILL_URL is the form's "pre-filled link". The form
 *    saves answers to its linked Sheet. We post the email to the form's formResponse endpoint.
 * 2. Apps Script web app: GOOGLE_SHEET_WEBHOOK_URL + GOOGLE_SHEET_SECRET. Also skips duplicates.
 *
 * Returns null when neither is configured, so the caller can fall back or say so.
 * Runs on the server only: the links never reach the browser.
 */
export type SheetResult = "added" | "already" | "error";

export async function addToWaitlistSheet(email: string, source: string): Promise<SheetResult | null> {
  const prefill = process.env.GOOGLE_FORM_PREFILL_URL;
  if (prefill) return addViaForm(prefill, email);

  const url = process.env.GOOGLE_SHEET_WEBHOOK_URL;
  const secret = process.env.GOOGLE_SHEET_SECRET;
  if (url && secret) return addViaScript(url, secret, email, source);

  return null;
}

/**
 * Turns a pre-filled link like
 *   https://docs.google.com/forms/d/e/FORM_ID/viewform?usp=pp_url&entry.123456=test@example.com
 * into the endpoint ".../formResponse" and the field name "entry.123456".
 */
export function parseFormPrefill(prefill: string): { action: string; field: string } | null {
  try {
    const u = new URL(prefill);
    const field = [...u.searchParams.keys()].find((k) => /^entry\.\d+$/.test(k));
    if (!field || !u.pathname.endsWith("/viewform")) return null;
    return { action: `${u.origin}${u.pathname.replace(/\/viewform$/, "/formResponse")}`, field };
  } catch {
    return null;
  }
}

async function addViaForm(prefill: string, email: string): Promise<SheetResult> {
  const form = parseFormPrefill(prefill);
  if (!form) {
    console.error("[waitlist] GOOGLE_FORM_PREFILL_URL is not a valid pre-filled form link");
    return "error";
  }
  try {
    const res = await fetch(form.action, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ [form.field]: email }).toString(),
      redirect: "follow",
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error("[waitlist] form responded", res.status);
      return "error";
    }
    return "added";
  } catch (err) {
    console.error("[waitlist] form request failed:", err instanceof Error ? err.message : err);
    return "error";
  }
}

async function addViaScript(url: string, secret: string, email: string, source: string): Promise<SheetResult> {
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ secret, email, source }),
      // Apps Script answers with a redirect to the result; fetch follows it.
      redirect: "follow",
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error("[waitlist] sheet responded", res.status);
      return "error";
    }
    const data = (await res.json()) as { ok?: boolean; status?: string };
    if (data.ok && (data.status === "added" || data.status === "already")) return data.status;
    console.error("[waitlist] sheet rejected the request:", data.status ?? "unknown");
    return "error";
  } catch (err) {
    console.error("[waitlist] sheet request failed:", err instanceof Error ? err.message : err);
    return "error";
  }
}
