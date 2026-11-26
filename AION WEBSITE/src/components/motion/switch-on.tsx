"use client";

import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";

/**
 * The brand moment: a big version of the logo's switch that turns from OFF to ON as you scroll.
 * The section is tall and its content sticks to the screen while the switch moves.
 * With reduced motion it renders once, already switched on.
 */
export function SwitchOn() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 110, damping: 26, mass: 0.4 });

  // Knob geometry follows the logo: pill 71 x 47, knob diameter 31, off at x=8, on at x=32.
  const knobLeft = useTransform(p, [0.18, 0.6], ["11.27%", "45.07%"]);
  const pillColor = useTransform(p, [0.18, 0.6], ["#3f3f46", "#c6f432"]);
  const knobColor = useTransform(p, [0.18, 0.6], ["#a1a1aa", "#0a0a0a"]);
  const glow = useTransform(p, [0.35, 0.7], [0, 1]);
  const offOpacity = useTransform(p, [0.25, 0.42], [1, 0]);
  const onOpacity = useTransform(p, [0.45, 0.62], [0, 1]);
  const onY = useTransform(p, [0.45, 0.62], [24, 0]);
  const stateOff = useTransform(p, [0.38, 0.42], [1, 0]);
  const stateOn = useTransform(p, [0.42, 0.46], [0, 1]);

  if (reduce) {
    return (
      <section aria-label="AionOS switched on" className="border-t border-border py-24">
        <div className="container-page flex flex-col items-center gap-10 text-center">
          <Pill knobLeft="45.07%" pill="#c6f432" knob="#0a0a0a" />
          <OnText />
        </div>
      </section>
    );
  }

  return (
    <section ref={ref} aria-label="From off to on" className="relative h-[260vh] border-t border-border">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 size-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime/25 blur-[120px]"
          style={{ opacity: glow }}
        />
        <div className="container-page relative flex flex-col items-center gap-10 text-center">
          <div className="label-mono relative h-5 text-muted-foreground">
            <motion.span className="absolute inset-0" style={{ opacity: stateOff }}>
              State: off
            </motion.span>
            <motion.span className="absolute inset-0 whitespace-nowrap text-brand" style={{ opacity: stateOn }}>
              State: on
            </motion.span>
            <span className="invisible">State: off</span>
          </div>

          <Pill knobLeft={knobLeft} pill={pillColor} knob={knobColor} />

          <div className="relative grid w-full place-items-center">
            <motion.div className="col-start-1 row-start-1" style={{ opacity: offOpacity }}>
              <p className="mx-auto max-w-[16ch] font-heading text-[clamp(1.8rem,5vw,3.4rem)] font-bold leading-[1.08] tracking-[-0.03em] text-muted-foreground">
                Off: you look after your computer.
              </p>
            </motion.div>
            <motion.div className="col-start-1 row-start-1" style={{ opacity: onOpacity, y: onY }}>
              <OnText />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function OnText() {
  return (
    <div>
      <p className="mx-auto max-w-[18ch] font-heading text-[clamp(1.8rem,5vw,3.4rem)] font-bold leading-[1.08] tracking-[-0.03em]">
        On: your computer <span className="text-brand">looks after you.</span>
      </p>
      <p className="mx-auto mt-5 max-w-[46ch] text-lg text-muted-foreground">
        Memory, storage, old files, the things you forget. AionOS handles them quietly, on your device, by your rules.
      </p>
    </div>
  );
}

type Val = string | import("motion/react").MotionValue<string>;

function Pill({ knobLeft, pill, knob }: { knobLeft: Val; pill: Val; knob: Val }) {
  return (
    <motion.div
      aria-hidden="true"
      className="relative aspect-[71/47] w-[min(56vw,340px)] rounded-full"
      style={{ backgroundColor: pill }}
    >
      <motion.div
        className="absolute top-1/2 aspect-square w-[43.66%] -translate-y-1/2 rounded-full"
        style={{ left: knobLeft, backgroundColor: knob }}
      />
    </motion.div>
  );
}
