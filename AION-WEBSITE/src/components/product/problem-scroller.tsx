"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { FillLine } from "@/components/motion/scroll-effects";
import { problems } from "@/lib/content";
import { cn } from "@/lib/utils";
import { Laptop } from "./laptop";

/**
 * Problem section: a drawn laptop stays in place (desktop) while the three problems scroll past.
 * Its screen switches to match the problem in the middle of the viewport.
 * Screens 1 and 2 show a real reading from the founder's laptop (core/monitor.py, Day 4).
 */

const DAY4 = { diskUsed: 434.9, diskTotal: 463.4, diskFree: 28.5, diskPct: 93.9, ramUsed: 14.7, ramTotal: 15.7, ramPct: 93.5, cpuPct: 28.9 };

const captions = [
  "Real reading · founder's laptop · core/monitor.py · 6 Dec 2026",
  "Real reading · founder's laptop · core/monitor.py · 6 Dec 2026",
  "Illustration",
];

export function ProblemScroller() {
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  // Small screens: the laptop is not sticky, so cycle the screens on a timer instead.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    if (mq.matches || reduce) return;
    const id = window.setInterval(() => setActive((a) => (a + 1) % problems.length), 3200);
    return () => window.clearInterval(id);
  }, [reduce]);

  return (
    <div className="grid gap-10 md:grid-cols-[0.95fr_1.05fr] md:gap-14">
      <div className="md:sticky md:top-28 md:self-start">
        <Laptop>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active}
              className="absolute inset-0"
              initial={reduce ? false : { opacity: 0, y: "3%" }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: "-3%" }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              aria-hidden="true"
            >
              {active === 0 && <DiskScreen />}
              {active === 1 && <MemoryScreen />}
              {active === 2 && <SearchScreen />}
            </motion.div>
          </AnimatePresence>
        </Laptop>
        <p className="label-mono mt-5 text-center text-[0.62rem] text-muted-foreground">{captions[active]}</p>
      </div>

      <div ref={listRef} className="relative flex flex-col md:py-[8vh]">
        <FillLine target={listRef} direction="y" className="absolute bottom-0 left-0 top-0 w-[3px]" />
        {problems.map((p, i) => (
          <motion.div
            key={p.title}
            className="flex flex-col gap-2 py-6 pl-6 md:min-h-[30vh] md:justify-center"
            onViewportEnter={() => setActive(i)}
            viewport={{ margin: "-45% 0px -45% 0px" }}
          >
            <span className={cn("font-mono text-[13px] transition-colors", active === i ? "text-brand" : "text-muted-foreground")}>
              0{i + 1}
            </span>
            <h3 className={cn("text-xl font-semibold transition-opacity duration-300 md:text-2xl", active !== i && "md:opacity-45")}>
              {p.title}
            </h3>
            <p className={cn("max-w-[46ch] text-muted-foreground transition-opacity duration-300", active !== i && "md:opacity-60")}>
              {p.body}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ---------- screens (sizes in cqw = % of screen width) ---------- */

function ScreenHeader({ label, chip, tone }: { label: string; chip: string; tone: "warn" | "muted" }) {
  return (
    <div className="flex items-center justify-between">
      <span className="flex items-center font-mono uppercase text-[#a1a1aa]" style={{ fontSize: "2.2cqw", gap: "1.4cqw" }}>
        <span className="rounded-full bg-lime" style={{ width: "1.4cqw", height: "1.4cqw" }} />
        {label}
      </span>
      <span
        className={cn("rounded-full border font-mono uppercase", tone === "warn" ? "border-[#f87171] text-[#f87171]" : "border-[#3f3f46] text-[#a1a1aa]")}
        style={{ fontSize: "1.9cqw", padding: "0.5cqw 1.8cqw" }}
      >
        {chip}
      </span>
    </div>
  );
}

function Meter({ pct }: { pct: number }) {
  const reduce = useReducedMotion();
  return (
    <div className="overflow-hidden rounded-full bg-[#262626]" style={{ height: "2.2cqw" }}>
      <motion.div
        className="h-full rounded-full bg-gradient-to-r from-lime via-[#facc15] to-[#f87171]"
        initial={{ width: reduce ? `${pct}%` : "8%" }}
        animate={{ width: `${pct}%` }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
      />
    </div>
  );
}

function BigNumber({ value, unit }: { value: string; unit: string }) {
  return (
    <p className="font-heading font-semibold leading-none tracking-[-0.03em]" style={{ fontSize: "13cqw" }}>
      {value}
      <span className="text-[#a1a1aa]" style={{ fontSize: "5cqw", marginLeft: "1.2cqw" }}>
        {unit}
      </span>
    </p>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between border-t border-[#262626] font-mono" style={{ fontSize: "2.5cqw", paddingTop: "1.6cqw" }}>
      <span className="text-[#a1a1aa]">{k}</span>
      <span>{v}</span>
    </div>
  );
}

function DiskScreen() {
  return (
    <div className="flex h-full flex-col" style={{ padding: "5cqw", gap: "3cqw" }}>
      <ScreenHeader label="Disk C:" chip="Almost full" tone="warn" />
      <BigNumber value={`${DAY4.diskPct}`} unit="% used" />
      <Meter pct={DAY4.diskPct} />
      <div className="mt-auto flex flex-col" style={{ gap: "1.6cqw" }}>
        <Row k="Used" v={`${DAY4.diskUsed} GB of ${DAY4.diskTotal} GB`} />
        <Row k="Free" v={`${DAY4.diskFree} GB`} />
      </div>
    </div>
  );
}

function MemoryScreen() {
  return (
    <div className="flex h-full flex-col" style={{ padding: "5cqw", gap: "3cqw" }}>
      <ScreenHeader label="Memory" chip="Running slow" tone="warn" />
      <BigNumber value={`${DAY4.ramPct}`} unit="% used" />
      <Meter pct={DAY4.ramPct} />
      <div className="mt-auto flex flex-col" style={{ gap: "1.6cqw" }}>
        <Row k="In use" v={`${DAY4.ramUsed} GB of ${DAY4.ramTotal} GB`} />
        <Row k="CPU" v={`${DAY4.cpuPct}% busy`} />
      </div>
    </div>
  );
}

function SearchScreen() {
  return (
    <div className="flex h-full flex-col" style={{ padding: "5cqw", gap: "3.2cqw" }}>
      <ScreenHeader label="File search" chip="0 results" tone="muted" />
      <div
        className="flex items-center rounded-[1.4cqw] border border-[#3f3f46] bg-[#141414] font-mono"
        style={{ padding: "2.2cqw 2.6cqw", fontSize: "3.2cqw", gap: "1.6cqw" }}
      >
        <span className="text-[#71717a]">⌕</span>
        <span>tax form 2023</span>
        <motion.span
          className="bg-lime"
          style={{ width: "0.5cqw", height: "3.6cqw" }}
          animate={{ opacity: [1, 0, 1] }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        />
      </div>
      <div className="flex flex-1 flex-col items-center justify-center text-center" style={{ gap: "1.4cqw" }}>
        <p className="font-heading font-semibold" style={{ fontSize: "4.4cqw" }}>
          No items match your search.
        </p>
        <p className="text-[#a1a1aa]" style={{ fontSize: "2.6cqw" }}>
          Was it in Downloads? Desktop? A folder from 2023?
        </p>
      </div>
    </div>
  );
}
