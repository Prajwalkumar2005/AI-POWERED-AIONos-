import "server-only";

/**
 * Waitlist storage in a Google Sheet, through a small Apps Script web app
 * (script and setup: google-sheets/README.md). Free, no database to run.
 *
 * Returns null when the sheet isn't configured, so the caller can fall back or say so.
 * The secret is sent in the body and checked by the script, so only this site can write rows.
 */
export type SheetResult = "added" | "already" | "error";

export async function addToWaitlistSheet(email: string, source: string): Promise<SheetResult | null> {
  const url = process.env.GOOGLE_SHEET_WEBHOOK_URL;
  const secret = process.env.GOOGLE_SHEET_SECRET;
  if (!url || !secret) return null;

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
