"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Turnstile } from "@marsidev/react-turnstile";
import { CheckCircle2, Loader2 } from "lucide-react";
import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { joinWaitlist } from "@/app/actions/waitlist";
import { waitlistSchema, type WaitlistInput, type WaitlistResult } from "@/lib/validation";
import { buttonClass } from "./button-link";

const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

export function WaitlistForm() {
  const [pending, startTransition] = useTransition();
  const [result, setResult] = useState<WaitlistResult | null>(null);
  const [token, setToken] = useState<string>();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<WaitlistInput>({
    resolver: zodResolver(waitlistSchema),
    defaultValues: { email: "", company: "" },
  });

  const onSubmit = handleSubmit((values) => {
    startTransition(async () => {
      const res = await joinWaitlist({ ...values, turnstileToken: token });
      setResult(res);
      if (res.status === "error" && res.fieldErrors?.email) {
        setError("email", { message: res.fieldErrors.email });
      } else if (res.status === "success" || res.status === "already") {
        toast.success(res.message);
      } else {
        toast(res.message);
      }
    });
  });

  const done = result?.status === "success" || result?.status === "already";

  if (done) {
    return (
      <div role="status" className="flex items-start gap-3 rounded-2xl bg-ink p-5 text-paper">
        <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-lime" strokeWidth={1.75} aria-hidden="true" />
        <p className="font-semibold">{result.message}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-3">
      <label htmlFor="waitlist-email" className="label-mono text-ink">
        Your email
      </label>
      <div className="flex flex-wrap gap-2">
        <input
          id="waitlist-email"
          type="email"
          autoComplete="email"
          inputMode="email"
          placeholder="you@example.com"
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? "waitlist-email-error" : undefined}
          className="h-[52px] min-w-0 flex-[1_1_220px] rounded-full border-2 border-ink bg-paper px-5 text-base font-medium text-ink placeholder:text-[#71717a] focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-ink"
          {...register("email")}
        />
        <button type="submit" disabled={pending} className={buttonClass("dark", "lg")}>
          {pending ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : null}
          {pending ? "Joining…" : "Join the waitlist"}
        </button>
      </div>

      {/* Honeypot: hidden from people and screen readers, bots fill it in. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="waitlist-company">Company</label>
        <input id="waitlist-company" tabIndex={-1} autoComplete="off" {...register("company")} />
      </div>

      {siteKey ? (
        <Turnstile siteKey={siteKey} onSuccess={setToken} onExpire={() => setToken(undefined)} options={{ theme: "light", size: "flexible" }} />
      ) : null}

      <p id="waitlist-email-error" role="status" className="min-h-[1.5em] text-[15px] font-semibold text-ink">
        {errors.email?.message ?? (result ? result.message : "")}
      </p>
    </form>
  );
}
