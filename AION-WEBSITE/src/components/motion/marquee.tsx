"use client";

import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

const promises = ["Always on", "Never sharing", "Runs on your device", "Nothing deleted without a verified backup", "You set the rules"];
const chores = ["Free up space", "Find any file", "Remember your day", "Calm the busy apps", "Undo anything"];

/** Keeps a value inside [min, max) by wrapping around, so the ticker loops seamlessly. */
function wrap(min: number, max: number, v: number) {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
}

/**
 * One endless row. It drifts on its own and reacts to scrolling:
 * scroll faster and it speeds up, scroll up and it changes direction.
 * The content is repeated twice so it can loop from -50% back to 0%.
 */
function VelocityRow({ children, baseVelocity }: { children: ReactNode; baseVelocity: number }) {
  const reduce = useReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 4], { clamp: false });
  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);
  const direction = useRef(1);

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    const vf = velocityFactor.get();
    if (vf < 0) direction.current = -1;
    else if (vf > 0) direction.current = 1;
    let moveBy = direction.current * baseVelocity * (delta / 1000);
    moveBy += direction.current * moveBy * Math.abs(vf);
    baseX.set(baseX.get() + moveBy);
  });

  return (
    <div className="flex overflow-hidden whitespace-nowrap">
      <motion.div className="flex shrink-0" style={{ x }}>
        {children}
        {children}
      </motion.div>
    </div>
  );
}

function SwitchDot({ dim = false }: { dim?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn("relative inline-block h-[0.62em] w-[0.95em] shrink-0 rounded-full", dim ? "bg-border" : "bg-lime")}
    >
      <span className={cn("absolute right-[8%] top-1/2 aspect-square h-[66%] -translate-y-1/2 rounded-full", dim ? "bg-muted-foreground" : "bg-ink")} />
    </span>
  );
}

function Items({ items, muted = false }: { items: string[]; muted?: boolean }) {
  return (
    <div className="flex shrink-0 items-center" aria-hidden="true">
      {items.map((t) => (
        <span key={t} className="flex items-center gap-8 pr-8">
          <span
            className={cn(
              "font-heading font-bold tracking-[-0.03em]",
              muted ? "text-[clamp(1.6rem,4vw,3rem)] text-muted-foreground/60" : "text-[clamp(2rem,5vw,3.75rem)]",
            )}
          >
            {t}
          </span>
          <SwitchDot dim={muted} />
        </span>
      ))}
    </div>
  );
}

/** Two brand tickers moving in opposite directions, tied to scroll speed. */
export function Marquee() {
  return (
    <section aria-label="What AionOS promises" className="overflow-hidden border-y border-border bg-card py-8">
      <p className="sr-only">
        Always on. Never sharing. Runs on your device. Nothing deleted without a verified backup. You set the rules.
      </p>
      <div className="flex flex-col gap-3">
        <VelocityRow baseVelocity={-2.2}>
          <Items items={promises} />
        </VelocityRow>
        <VelocityRow baseVelocity={1.6}>
          <Items items={chores} muted />
        </VelocityRow>
      </div>
    </section>
  );
}
