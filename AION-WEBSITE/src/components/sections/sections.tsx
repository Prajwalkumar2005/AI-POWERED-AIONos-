import Image from "next/image";
import { DashboardPreview } from "@/components/product/dashboard-preview";
import { InContextPhoto } from "@/components/product/in-context";
import { ProblemScroller } from "@/components/product/problem-scroller";
import { ProofTerminal } from "@/components/product/proof-terminal";
import { buttonClass } from "@/components/site/button-link";
import { GithubIcon, IconTile, LinkedinIcon } from "@/components/site/icons";
import { Reveal } from "@/components/site/reveal";
import { SectionHead } from "@/components/site/section-head";
import { StatusPill } from "@/components/site/status-pill";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import {
  archiveSteps,
  buildLog,
  faqs,
  privacyPoints,
  restoreSteps,
  roadmap,
} from "@/lib/content";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { WaitlistForm } from "@/components/site/waitlist-form";
import { FeaturesBento } from "@/components/sections/features-bento";
import { FounderAvatar } from "@/components/site/founder-avatar";
import { FillText, TiltIn, ZoomOnScroll } from "@/components/motion/scroll-effects";
import studentNight from "../../../public/images/student-hostel-night.jpg";
import { StepsTrack, TimelineTrack } from "@/components/motion/tracks";

function Block({ id, children, className }: { id?: string; children: React.ReactNode; className?: string }) {
  return (
    <section id={id} className={cn("border-t border-border py-24", className)}>
      <div className="container-page">{children}</div>
    </section>
  );
}

const card =
  "flex min-w-0 flex-col gap-3 rounded-[14px] border border-border bg-card p-6 transition-[translate,border-color,box-shadow] duration-300 hover:-translate-y-1.5 hover:border-brand/60 hover:shadow-[0_18px_40px_-18px_rgba(198,244,50,0.35)]";

export function Problem() {
  return (
    <Block id="problem">
      <SectionHead num="01" label="The problem" lead="Computers still need babysitting." rest="Storage, memory and lost files all land on you." />
      <Reveal className="relative mb-16 overflow-hidden rounded-[24px] border border-border">
        <ZoomOnScroll>
          <div className="relative aspect-[4/3] sm:aspect-[21/9]">
            <Image
              src={studentNight}
              alt="A tired student at a cluttered hostel desk late at night, hand on his forehead, staring at his laptop."
              fill
              sizes="(max-width: 1120px) 100vw, 1120px"
              className="object-cover object-[60%_45%]"
              placeholder="blur"
            />
          </div>
        </ZoomOnScroll>
        <span className="label-mono absolute bottom-3 left-4 rounded bg-black/55 px-2 py-1 text-[0.62rem] text-paper/80">
          Photo: AI-generated for AionOS
        </span>
      </Reveal>
      <ProblemScroller />
    </Block>
  );
}

export function Features() {
  return (
    <Block id="features">
      <SectionHead
        num="02"
        label="Features"
        lead="Five chores, handled."
        rest="Quietly, and by your rules."
        intro="Every action is explained and can be undone. Nothing happens outside the folders and limits you choose."
      />
      <FeaturesBento />
    </Block>
  );
}

export function Preview() {
  return (
    <Block id="preview">
      <SectionHead
        num="03"
        label="A first look"
        lead="Everything in order,"
        rest="at a glance."
        intro="A concept of the AionOS desktop app. The numbers are examples; the app itself arrives in Phase 7."
      />
      <TiltIn>
        <DashboardPreview />
      </TiltIn>
      <p className="label-mono mt-4 text-muted-foreground sm:hidden">Scroll sideways to see the whole screen</p>
    </Block>
  );
}

export function HowItWorks() {
  return (
    <Block id="how">
      <SectionHead
        num="04"
        label="How it works"
        lead="Safe first."
        rest="Space second."
        intro="Nothing leaves your laptop until a verified copy is in your own Drive. Deleting is always the last step, never the first."
      />
      <div className="mb-5 flex items-center gap-4">
        <span className="label-mono text-muted-foreground">Archive</span>
        <span className="h-px flex-1 bg-border" />
      </div>
      <StepsTrack>
      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {archiveSteps.map((s, i) => (
          <Reveal as="li" key={s.title} delay={i * 0.06} className={cn(card, i === 3 && "border-brand")}>
            <span className="font-mono text-[13px] text-muted-foreground">STEP {i + 1}</span>
            <IconTile name={s.icon} />
            <h3 className="text-lg font-semibold">{s.title}</h3>
            <p className="text-muted-foreground">{s.body}</p>
          </Reveal>
        ))}
      </ol>
      </StepsTrack>
      <div className="mb-5 mt-12 flex items-center gap-4">
        <span className="label-mono text-muted-foreground">Restore</span>
        <span className="h-px flex-1 bg-border" />
      </div>
      <ol className="grid gap-4 md:grid-cols-3">
        {restoreSteps.map((s, i) => (
          <Reveal as="li" key={s.title} delay={i * 0.06} className={card}>
            <span className="font-mono text-[13px] text-brand">{i + 1}</span>
            <h3 className="text-lg font-semibold">{s.title}</h3>
            <p className="text-muted-foreground">{s.body}</p>
          </Reveal>
        ))}
      </ol>
      <Reveal className="mt-16">
        <InContextPhoto />
      </Reveal>
    </Block>
  );
}

export function Privacy() {
  return (
    <Block id="privacy">
      <div className="rounded-[24px] border border-border bg-card p-[clamp(1.75rem,5vw,3.5rem)]">
        <div className="mb-7 flex items-center gap-3">
          <span className="rounded-full bg-lime px-2.5 py-1 font-mono text-xs font-medium text-ink">05</span>
          <span className="label-mono text-muted-foreground">Privacy and safety</span>
          <span aria-hidden="true" className="h-px flex-1 bg-border" />
        </div>
        <h2 className="mb-10 text-[clamp(2rem,5.5vw,3.75rem)] font-bold leading-[1.05] tracking-[-0.03em]">
          Always on.
          <br />
          <FillText>Never sharing.</FillText>
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {privacyPoints.map((p, i) => (
            <Reveal key={p.title} delay={(i % 2) * 0.06} className="flex flex-col gap-3 rounded-[14px] border border-border bg-background p-6">
              <IconTile name={p.icon} />
              <h3 className="text-lg font-semibold">{p.title}</h3>
              <p className="text-muted-foreground">{p.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </Block>
  );
}

export function Roadmap() {
  const lastActive = roadmap.reduce((last, r, i) => (r.status === "done" || r.status === "in-progress" ? i : last), 0);
  return (
    <Block id="roadmap">
      <SectionHead
        num="06"
        label="Roadmap"
        lead="Built one safe step"
        rest="at a time."
        intro="Every phase ships with tests before the next one begins. Nothing touches real files until the safety tests pass."
      />
      <TimelineTrack>
      <ol className="border-t border-border">
        {roadmap.map((r, i) => (
          <li
            key={r.phase}
            className="grid grid-cols-[28px_1fr] items-start gap-x-4 gap-y-1 border-b border-border py-5 sm:grid-cols-[110px_28px_1fr_auto]"
          >
            <span className="col-start-2 font-mono text-[13px] leading-6 text-muted-foreground sm:col-start-1">{r.phase}</span>
            <span
              aria-hidden="true"
              data-progress-end={i === lastActive ? "" : undefined}
              className={cn(
                "relative z-10 row-span-3 row-start-1 mt-1 size-3.5 rounded-full border-2 border-border bg-background sm:row-span-1 sm:col-start-2",
                r.status === "done" && "border-success bg-success",
                r.status === "in-progress" && "border-lime bg-lime shadow-[0_0_0_5px_rgba(198,244,50,0.22)]",
              )}
            />
            <div className="col-start-2 sm:col-start-3">
              <h3 className="text-[17px] font-semibold">{r.title}</h3>
              <p className="mt-0.5 text-[15px] text-muted-foreground">{r.body}</p>
              {(r.status === "done" || r.status === "in-progress") && (
                <a href="#proof" className="label-mono mt-2 inline-block text-[0.66rem] text-brand underline-offset-4 hover:underline">
                  See proof ↓
                </a>
              )}
            </div>
            <StatusPill status={r.status} className="col-start-2 mt-1 sm:col-start-4" />
          </li>
        ))}
      </ol>
      </TimelineTrack>
      <Reveal className="mt-16 scroll-mt-28">
        <div id="proof" className="mb-5 flex scroll-mt-28 items-center gap-4">
          <span className="label-mono text-muted-foreground">Proof, not promises · real terminal output</span>
          <span className="h-px flex-1 bg-border" />
        </div>
        <ProofTerminal repoUrl={site.links.github} />
      </Reveal>
    </Block>
  );
}

export function BuiltInPublic() {
  return (
    <Block id="story">
      <SectionHead num="07" label="Built in public" lead="A solo build," rest="shared every day." />
      <div className="grid items-start gap-10 lg:grid-cols-2">
        <Reveal className="flex flex-col gap-6">
          <blockquote className="font-heading text-[clamp(1.4rem,3vw,1.9rem)] font-semibold leading-snug tracking-[-0.01em]">
            &ldquo;I want a computer that looks after itself, and never does it by sending my files to someone else.&rdquo;
          </blockquote>
          <a
            href={site.links.linkedin}
            className="flex w-fit items-center gap-4 rounded-full border border-border py-2 pl-2 pr-5 transition-colors hover:border-brand"
          >
            <FounderAvatar size={52} />
            <span className="flex flex-col">
              <span className="font-heading font-semibold">{site.founderFullName}</span>
              <span className="text-sm text-muted-foreground">Founder · building AionOS in public</span>
            </span>
          </a>
          <p className="max-w-[56ch] text-[17px] text-muted-foreground">
            I&apos;m {site.founder}, and I&apos;m building AionOS on my own, one day at a time. I post every step on LinkedIn: what
            I built, what broke and what I learned. If this is a tool you&apos;d use, follow along and tell me what would help you
            most.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href={site.links.linkedin} className={buttonClass("outline", "md")}>
              <LinkedinIcon className="size-4" />
              Follow on LinkedIn
            </a>
            <a href={site.links.github} className={buttonClass("outline", "md")}>
              <GithubIcon className="size-4" />
              Star on GitHub
            </a>
          </div>
        </Reveal>
        <Reveal delay={0.08} className="overflow-hidden rounded-[14px] border border-border bg-card font-mono text-sm">
          {buildLog.map((d) => (
            <div key={d.day} className="grid grid-cols-[72px_1fr] gap-3 border-b border-border px-5 py-4 last:border-0">
              <b className="font-medium text-brand">{d.day}</b>
              <span className={"muted" in d && d.muted ? "text-muted-foreground" : ""}>{d.text}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </Block>
  );
}

export function Faq() {
  return (
    <Block id="faq">
      <SectionHead num="08" label="FAQ" lead="Questions," rest="answered straight." />
      <Accordion className="border-t border-border">
        {faqs.map((f) => (
          <AccordionItem key={f.q} value={f.q} className="border-b border-border">
            <AccordionTrigger className="py-5 font-heading text-lg font-semibold hover:no-underline">{f.q}</AccordionTrigger>
            <AccordionContent className="max-w-[68ch] pb-6 text-base text-muted-foreground">{f.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </Block>
  );
}

export function Waitlist() {
  return (
    <section id="waitlist" className="pb-24 pt-6">
      <div className="container-page">
        <Reveal className="grid items-end gap-10 rounded-[28px] bg-lime p-[clamp(2rem,6vw,4.5rem)] text-ink md:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-bold leading-[1.05] tracking-[-0.03em]">Be first to switch it on.</h2>
            <p className="mt-4 max-w-[46ch] text-lg">One email when the first build is ready to try. No newsletter, no spam.</p>
          </div>
          <WaitlistForm />
        </Reveal>
      </div>
    </section>
  );
}
