"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * A heading whose words light up one by one as it scrolls into the middle of the screen.
 * `lead` ends up in full colour, `rest` in the muted colour, so the heading reads in two tones.
 * Words start at low opacity but are always present in the HTML for search engines and screen readers.
 */
export function ScrollWords({
  lead,
  rest,
  as = "h2",
  className,
}: {
  lead: string;
  rest?: string;
  as?: "h2" | "p";
  className?: string;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 88%", "end 52%"] });

  const words = [
    ...lead.split(" ").map((w) => ({ w, muted: false })),
    ...(rest ? rest.split(" ").map((w) => ({ w, muted: true })) : []),
  ];
  const Tag = as === "p" ? motion.p : motion.h2;

  return (
    <Tag ref={ref} className={cn("font-heading font-bold tracking-[-0.03em]", className)}>
      {words.map((item, i) => (
        <Word
          key={`${item.w}-${i}`}
          progress={scrollYProgress}
          range={[i / words.length, (i + 1) / words.length]}
          muted={item.muted}
          still={!!reduce}
        >
          {item.w}
        </Word>
      ))}
    </Tag>
  );
}

function Word({
  children,
  progress,
  range,
  muted,
  still,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
  muted: boolean;
  still: boolean;
}) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <>
      <motion.span
        data-reveal
        className={cn("inline-block", muted && "text-muted-foreground")}
        style={still ? undefined : { opacity }}
      >
        {children}
      </motion.span>{" "}
    </>
  );
}
