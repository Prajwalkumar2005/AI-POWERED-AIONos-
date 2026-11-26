import { z } from "zod";

/** Lead types share one table. Only "waitlist" has a form today; the others are ready for later. */
export const leadTypes = ["waitlist", "beta", "contact"] as const;

export const waitlistSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, { error: "Please enter your email address." })
    .max(254, { error: "That email address is too long." })
    .pipe(z.email({ error: "Please enter a valid email address, like you@example.com." })),
  // Honeypot: real people never see or fill this field.
  company: z.string().max(0).optional().or(z.literal("")),
  turnstileToken: z.string().optional(),
});

export type WaitlistInput = z.infer<typeof waitlistSchema>;

export type WaitlistResult =
  | { status: "success"; message: string }
  | { status: "already"; message: string }
  | { status: "not_configured"; message: string }
  | { status: "error"; message: string; fieldErrors?: Partial<Record<"email", string>> };
