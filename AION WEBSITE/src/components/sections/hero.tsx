import { ArrowRight } from "lucide-react";
import { HeroDemo } from "@/components/product/hero-demo";
import { buttonClass } from "@/components/site/button-link";
import { GithubIcon } from "@/components/site/icons";
import { FloatOnScroll, StaggerWords } from "@/components/motion/scroll-effects";
import { Reveal } from "@/components/site/reveal";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section className="pb-24 pt-16 md:pt-20">
      <div className="container-page grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        <div className="min-w-0">
          <span className="label-mono mb-7 inline-flex items-center gap-2.5 rounded-full border border-border py-2 pl-2.5 pr-3.5 text-muted-foreground">
            <span className="size-2 rounded-full bg-lime shadow-[0_0_0_4px_rgba(198,244,50,0.25)]" />
            {site.status} · {site.version}<span className="hidden sm:inline"> · Built in public</span>
          </span>
          <h1 className="text-[clamp(2.5rem,7vw,4.5rem)] font-bold leading-[1.02] tracking-[-0.03em]">
            <StaggerWords text="Intelligence that's" />{" "}
            <StaggerWords text="always on." className="text-brand" delay={0.18} />
          </h1>
          <p className="mt-6 max-w-[56ch] text-[clamp(1.05rem,2vw,1.25rem)] leading-relaxed text-muted-foreground">
            AionOS looks after your laptop so you don&apos;t have to. It{" "}
            <b className="font-semibold text-foreground">frees memory and storage</b>, moves forgotten files to{" "}
            <b className="font-semibold text-foreground">your own Google Drive</b>, and{" "}
            <b className="font-semibold text-foreground">brings any of them back</b> when you ask in plain words. All of it
            runs on your device.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#waitlist" className={buttonClass("primary", "lg")}>
              Join the waitlist <ArrowRight className="size-[18px]" aria-hidden="true" />
            </a>
            <a href={site.links.github} className={buttonClass("outline", "lg")}>
              <GithubIcon className="size-[18px]" />
              Follow the build on GitHub
            </a>
          </div>
          <p className="label-mono mt-7 text-muted-foreground">{site.privacyLine}</p>
        </div>
        <Reveal delay={0.25} className="min-w-0">
          <FloatOnScroll>
            <HeroDemo />
          </FloatOnScroll>
        </Reveal>
      </div>
    </section>
  );
}
