import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "What the AionOS website collects, why, and how to have it deleted.",
  alternates: { canonical: "/privacy" },
};

// TODO: have this reviewed before launch; it describes the website only, not the AionOS app.
export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className="container-page flex-1 py-20">
        <p className="label-mono text-muted-foreground">Last updated: November 2026</p>
        <h1 className="mt-3 text-[clamp(2rem,5vw,3rem)] font-bold leading-tight tracking-[-0.02em]">Privacy policy</h1>
        <div className="mt-10 flex max-w-[68ch] flex-col gap-8 text-[17px] leading-relaxed text-muted-foreground [&_h2]:mb-2 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-foreground">
          <section>
            <h2>The short version</h2>
            <p>
              This website collects one thing on purpose: your email address, if you join the waitlist. We use it to send you
              one email when the first build is ready, and nothing else. We never sell or share it.
            </p>
          </section>
          <section>
            <h2>What we store</h2>
            <p>
              When you join the waitlist we store your email address, the date, and that it came from the website. It is kept
              in a Supabase database that only our server can read. A confirmation email is sent through Resend.
            </p>
          </section>
          <section>
            <h2>Spam protection and analytics</h2>
            <p>
              The form may use Cloudflare Turnstile to check that you&apos;re human. We use Vercel Analytics to count page
              visits; it does not use cookies or track you across sites.
            </p>
          </section>
          <section>
            <h2>Deleting your email</h2>
            <p>
              Reply to the confirmation email or contact us and we will delete your email address from the waitlist.
              {site.links.contactEmail ? ` You can also write to ${site.links.contactEmail}.` : ""}
            </p>
          </section>
          <section>
            <h2>The AionOS app</h2>
            <p>
              This policy covers the website only. The AionOS app is designed to run on your device: the AI model, your file
              notes and your activity log stay on your computer. See the{" "}
              <Link href="/#privacy" className="font-semibold text-foreground underline underline-offset-4">
                privacy section
              </Link>{" "}
              on the home page.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
