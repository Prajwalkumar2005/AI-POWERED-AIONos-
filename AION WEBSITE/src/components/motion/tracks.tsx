"use client";

import { useRef, type ReactNode } from "react";
import { FillLine } from "./scroll-effects";

/** Wraps the archive steps: a lime line above them fills left to right as you scroll. */
export function StepsTrack({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div ref={ref} className="relative">
      <FillLine target={ref} direction="x" className="mb-6 hidden h-1 lg:block" />
      {children}
    </div>
  );
}

/** Wraps the roadmap: a vertical line through the status dots fills top to bottom as you scroll. */
export function TimelineTrack({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div ref={ref} className="relative">
      <FillLine
        target={ref}
        direction="y"
        className="absolute bottom-6 left-[6px] top-6 w-0.5 sm:left-[132px]"
      />
      {children}
    </div>
  );
}
