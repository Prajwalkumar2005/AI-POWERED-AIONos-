import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { Hero } from "@/components/sections/hero";
import { Marquee } from "@/components/motion/marquee";
import { SwitchOn } from "@/components/motion/switch-on";
import {
  BuiltInPublic,
  Faq,
  Features,
  HowItWorks,
  Preview,
  Privacy,
  Problem,
  Roadmap,
  Waitlist,
} from "@/components/sections/sections";
import { faqs } from "@/lib/content";
import { site } from "@/lib/site";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-full bg-lime px-4 py-2 font-bold text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" className="flex-1">
        <Hero />
        <Marquee />
        <Problem />
        <SwitchOn />
        <Features />
        <Preview />
        <HowItWorks />
        <Privacy />
        <Roadmap />
        <BuiltInPublic />
        <Faq />
        <Waitlist />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        // JSON-LD for search engines: the product and the FAQ.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              name: site.name,
              description: site.description,
              applicationCategory: "UtilitiesApplication",
              operatingSystem: "Windows, Linux",
              license: "https://opensource.org/licenses/MIT",
              url: site.url,
            },
            {
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: faqs.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ]).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
