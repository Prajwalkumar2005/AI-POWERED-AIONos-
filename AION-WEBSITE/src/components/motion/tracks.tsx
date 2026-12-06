"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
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

/**
 * Wraps the roadmap: a grey track runs through every status dot, and a lime line fills it as you
 * scroll, but only down to the dot marked data-progress-end (the real progress point), never past it.
 */
export function TimelineTrack({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [fillBottom, setFillBottom] = useState<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // ResizeObserver also fires once right away, so this measures on mount and on every resize.
    const ro = new ResizeObserver(() => {
      const end = el.querySelector<HTMLElement>("[data-progress-end]");
      if (!end) return;
      const box = el.getBoundingClientRect();
      const dot = end.getBoundingClientRect();
      setFillBottom(box.bottom - (dot.top + dot.height / 2));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={ref} className="relative">
      <div aria-hidden="true" className="absolute bottom-6 left-[6px] top-6 w-0.5 rounded-full bg-border sm:left-[132px]" />
      {fillBottom !== null && (
        <FillLine direction="y" className="absolute left-[6px] top-6 w-0.5 sm:left-[132px]" style={{ bottom: fillBottom }} />
      )}
      {children}
    </div>
  );
}
