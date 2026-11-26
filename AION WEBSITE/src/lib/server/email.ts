import "server-only";
import { Resend } from "resend";
import NewLead from "@/emails/new-lead";
import WaitlistConfirmation from "@/emails/waitlist-confirmation";
import { site } from "@/lib/site";

/**
 * Sends the confirmation to the subscriber and a notification to the team.
 * Skipped (returns false) when RESEND_API_KEY or RESEND_FROM is not set.
 * Email failures never block a signup: the lead is already saved.
 */
export async function sendWaitlistEmails(email: string): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM; // e.g. "AionOS <hello@your-domain.com>"
  if (!apiKey || !from) return false;

  const resend = new Resend(apiKey);
  const notify = process.env.LEADS_NOTIFY_EMAIL;

  const jobs = [
    resend.emails.send({
      from,
      to: email,
      subject: "You're on the AionOS waitlist",
      react: WaitlistConfirmation({ githubUrl: site.links.github }),
    }),
  ];
  if (notify) {
    jobs.push(
      resend.emails.send({
        from,
        to: notify,
        subject: `New waitlist signup: ${email}`,
        react: NewLead({ email, type: "waitlist", source: "website" }),
      }),
    );
  }

  const results = await Promise.allSettled(jobs);
  return results.every((r) => r.status === "fulfilled" && !r.value.error);
}
