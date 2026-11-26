import type { ReactNode } from "react";
import { ScrollWords } from "@/components/motion/scroll-words";
import { Reveal } from "./reveal";

/**
 * Section header: lime number chip, a mono label and a hairline, then a big two-tone heading
 * whose words light up as you scroll, and an optional intro.
 */
export function SectionHead({
  num,
  label,
  lead,
  rest,
  intro,
}: {
  num: string;
  label: string;
  lead: string;
  rest?: string;
  intro?: ReactNode;
}) {
  return (
    <div className="mb-14">
      <Reveal className="mb-7 flex items-center gap-3">
        <span className="rounded-full bg-lime px-2.5 py-1 font-mono text-xs font-medium text-ink">{num}</span>
        <span className="label-mono text-muted-foreground">{label}</span>
        <span aria-hidden="true" className="h-px flex-1 bg-border" />
      </Reveal>
      <ScrollWords
        lead={lead}
        rest={rest}
        className="max-w-[20ch] text-[clamp(2.1rem,5.4vw,4rem)] leading-[1.04]"
      />
      {intro ? (
        <Reveal delay={0.05}>
          <p className="mt-6 max-w-[58ch] text-lg leading-relaxed text-muted-foreground md:text-xl">{intro}</p>
        </Reveal>
      ) : null}
    </div>
  );
}
