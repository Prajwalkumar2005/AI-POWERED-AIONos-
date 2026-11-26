"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

/**
 * Fades and slides content up once when it scrolls into view. Marked with data-reveal so the
 * <noscript> style in the root layout shows it when JavaScript is off. Honors reduced motion.
 */
export function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  /** Use "li" inside <ol>/<ul> so the list markup stays valid. */
  as?: "div" | "li";
}) {
  const Comp = as === "li" ? motion.li : motion.div;
  return (
    <Comp
      data-reveal
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </Comp>
  );
}
