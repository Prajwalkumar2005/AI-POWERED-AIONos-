"use client";

import {
  animate,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Thin lime bar along the top of the window showing how far down the page you are. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-lime"
      style={{ scaleX }}
    />
  );
}

/** Hero headline: words rise into place one after another on load. */
export function StaggerWords({ text, className, delay = 0 }: { text: string; className?: string; delay?: number }) {
  const words = text.split(" ");
  return (
    <span className={className}>
      {words.map((w, i) => (
        <span key={`${w}-${i}`} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span
            data-reveal
            className="inline-block"
            initial={{ y: "105%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: delay + i * 0.07 }}
          >
            {w}
          </motion.span>
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </span>
  );
}

/** Moves its child up a little slower than the page scrolls (parallax), with a slight tilt. */
export function FloatOnScroll({ children, className }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 700], [0, reduce ? 0 : -70]);
  const rotate = useTransform(scrollY, [0, 700], [0, reduce ? 0 : -2]);
  return (
    <motion.div className={className} style={{ y, rotate }}>
      {children}
    </motion.div>
  );
}

/** Tilts a panel up from a 3D angle into place as it scrolls into view. */
export function TiltIn({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const rotateX = useTransform(p, [0, 1], [reduce ? 0 : 24, 0]);
  const scale = useTransform(p, [0, 1], [reduce ? 1 : 0.9, 1]);
  const opacity = useTransform(p, [0, 0.4], [reduce ? 1 : 0.35, 1]);
  return (
    <div ref={ref} className={cn("[perspective:1400px]", className)}>
      <motion.div style={{ rotateX, scale, opacity, transformOrigin: "50% 100%" }}>{children}</motion.div>
    </div>
  );
}

/** Zooms content from slightly enlarged to normal while it scrolls through the screen. */
export function ZoomOnScroll({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 0.55], [reduce ? 1 : 1.14, 1]);
  return (
    <div ref={ref} className={cn("overflow-hidden", className)}>
      <motion.div style={{ scale }}>{children}</motion.div>
    </div>
  );
}

/** A lime line that fills as the given element scrolls past (horizontal or vertical). */
export function FillLine({
  target,
  direction = "x",
  className,
  style,
}: {
  /** What to track while scrolling. Leave out to track the line itself. */
  target?: React.RefObject<HTMLElement | null>;
  direction?: "x" | "y";
  className?: string;
  style?: React.CSSProperties;
}) {
  const own = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: target ?? own, offset: ["start 75%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });
  return (
    <div ref={own} aria-hidden="true" className={cn("overflow-hidden rounded-full bg-border", className)} style={style}>
      <motion.div
        className={cn("h-full w-full rounded-full bg-lime", direction === "x" ? "origin-left" : "origin-top")}
        style={direction === "x" ? { scaleX: progress } : { scaleY: progress }}
      />
    </div>
  );
}

/** Text that fills from grey to brand lime, left to right, as it scrolls into the middle of the screen. */
export function FillText({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const size = useTransform(scrollYProgress, [0, 1], reduce ? ["100%", "100%"] : ["0%", "100%"]);
  const backgroundSize = useTransform(size, (s) => `${s} 100%, 100% 100%`);
  return (
    <motion.span
      ref={ref}
      className={cn("bg-clip-text text-transparent", className)}
      style={{
        backgroundImage: "linear-gradient(var(--brand-text), var(--brand-text)), linear-gradient(var(--muted-foreground), var(--muted-foreground))",
        backgroundRepeat: "no-repeat",
        backgroundSize,
        WebkitBackgroundClip: "text",
      }}
    >
      {children}
    </motion.span>
  );
}

/** Counts a number up from zero the first time it comes into view. */
export function CountUp({ to, decimals = 0, className }: { to: number; decimals?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduce = useReducedMotion();
  const [value, setValue] = useState(to);

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, to, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setValue(v),
    });
    return () => controls.stop();
  }, [inView, reduce, to]);

  return (
    <span ref={ref} className={className}>
      {value.toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
    </span>
  );
}

export type { MotionValue };
