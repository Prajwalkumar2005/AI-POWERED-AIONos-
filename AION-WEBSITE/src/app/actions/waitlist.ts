"use server";

import { headers } from "next/headers";
import { addToWaitlistSheet } from "@/lib/server/sheets";
import { getSupabaseAdmin } from "@/lib/server/supabase";
import { sendWaitlistEmails } from "@/lib/server/email";
import { verifyTurnstile } from "@/lib/server/turnstile";
import { waitlistSchema, type WaitlistResult } from "@/lib/validation";

/**
 * Saves a waitlist signup to the Google Sheet (when configured), otherwise to Supabase.
 * Public, unauthenticated by design, so it:
 * validates on the server, drops honeypot hits, checks Turnstile (when configured),
 * stores only the email, type and source, and never reveals whether an email exists.
 */
export async function joinWaitlist(input: {
  email: string;
  company?: string;
  turnstileToken?: string;
}): Promise<WaitlistResult> {
  const parsed = waitlistSchema.safeParse(input);
  if (!parsed.success) {
    const emailError = parsed.error.issues.find((i) => i.path[0] === "email")?.message;
    return {
      status: "error",
      message: emailError ?? "Something in the form isn't right. Please check it and try again.",
      fieldErrors: emailError ? { email: emailError } : undefined,
    };
  }

  const { email, company, turnstileToken } = parsed.data;

  // Honeypot filled in: pretend success so bots learn nothing.
  if (company) {
    return { status: "success", message: "You're on the list. We'll email you once, when the first build is ready." };
  }

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() ?? undefined;
  const human = await verifyTurnstile(turnstileToken, ip);
  if (!human) {
    return { status: "error", message: "We couldn't confirm you're human. Please wait for the check to finish and try again." };
  }

  const normalized = email.toLowerCase();
  const onList = "You're on the list. We'll email you once, when the first build is ready.";

  // 1) Google Sheet (simple, free): used when GOOGLE_SHEET_WEBHOOK_URL is set.
  const sheet = await addToWaitlistSheet(normalized, "website");
  if (sheet === "already") {
    return { status: "already", message: "You're already on the list. We'll email you once, when the first build is ready." };
  }
  if (sheet === "error") {
    return { status: "error", message: "We couldn't save your email just now. Nothing was stored. Please try again in a minute." };
  }
  if (sheet === "added") {
    const mailed = await sendWaitlistEmails(normalized);
    return { status: "success", message: mailed ? "You're on the list. Check your inbox for a confirmation email." : onList };
  }

  // 2) Supabase: used when the sheet isn't set up but Supabase is.
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return {
      status: "not_configured",
      message: "The waitlist isn't connected yet, so your email was not saved. For now, follow the build on GitHub.",
    };
  }

  const { error } = await supabase.from("leads").insert({ email: normalized, type: "waitlist", source: "website" });

  if (error) {
    // 23505 = unique violation: this email is already on the waitlist.
    if (error.code === "23505") {
      return { status: "already", message: "You're already on the list. We'll email you once, when the first build is ready." };
    }
    console.error("[waitlist] insert failed:", error.message);
    return { status: "error", message: "We couldn't save your email just now. Nothing was stored. Please try again in a minute." };
  }

  const mailed = await sendWaitlistEmails(normalized);
  return { status: "success", message: mailed ? "You're on the list. Check your inbox for a confirmation email." : onList };
}
