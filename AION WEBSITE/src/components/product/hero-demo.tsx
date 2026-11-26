"use client";

import { CheckCircle2, FileText } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { Logo } from "@/components/brand/logo";

/**
 * Concept preview of the restore flow. Steps play in a loop:
 * user asks -> AionOS offers matches -> file restored, disk meter frees up.
 * Static (all steps visible) for reduced-motion users and before hydration.
 */
const STEPS = 4;

export function HeroDemo() {
  const [step, setStep] = useState(STEPS);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    let s = 0;
    const start = setTimeout(() => setStep(0), 0);
    const id = setInterval(() => {
      s = s >= STEPS + 1 ? 0 : s + 1;
      setStep(Math.min(s, STEPS));
    }, 1400);
    return () => {
      clearTimeout(start);
      clearInterval(id);
    };
  }, []);

  const show = (n: number) => step >= n;

  return (
    <div
      role="img"
      aria-label="Concept preview: the user asks AionOS to bring back their tax form, AionOS offers two matches and restores the chosen file while disk space is freed."
      className="overflow-hidden rounded-[20px] border border-border bg-card text-card-foreground shadow-[0_24px_60px_rgba(0,0,0,0.35)]"
    >
      <div className="flex items-center justify-between border-b border-border px-5 py-3.5">
        <Logo className="w-[92px] text-foreground" />
        <span className="label-mono text-[0.68rem] text-muted-foreground">Local · Offline</span>
      </div>

      <div className="flex min-h-[340px] flex-col gap-3.5 p-5">
        <div className="flex flex-col gap-2.5 rounded-[14px] bg-surface-2 px-4 py-3.5">
          <div className="flex justify-between font-mono text-[13px] tabular-nums">
            <span>Disk C:</span>
            <span className="text-muted-foreground">{show(4) ? "164" : "231"} of 256 GB used</span>
          </div>
          <div className="h-2.5 overflow-hidden rounded-full bg-border">
            <div
              className="h-full rounded-full bg-lime transition-[width] duration-700 ease-out"
              style={{ width: show(4) ? "64%" : "90%" }}
            />
          </div>
          <div className="flex justify-between font-mono text-[13px] tabular-nums">
            <span className="text-brand">67 GB freed</span>
            <span className="text-muted-foreground">1,284 files in your Drive</span>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {show(1) && (
            <motion.div
              key="ask"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="max-w-[88%] self-end rounded-2xl rounded-br-md bg-lime px-3.5 py-3 text-[15px] font-semibold text-ink"
            >
              Bring back my tax form
            </motion.div>
          )}
          {show(2) && (
            <motion.div
              key="matches"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="max-w-[92%] self-start rounded-2xl rounded-bl-md bg-surface-2 px-3.5 py-3 text-[15px]"
            >
              I found 2 files that match. Which one?
              <div className="mt-2.5 flex flex-col gap-2">
                {[
                  { name: "Form16_FY2024-25.pdf", when: "archived Mar", sel: true },
                  { name: "ITR-V_acknowledgement.pdf", when: "archived Jan", sel: false },
                ].map((f) => (
                  <div
                    key={f.name}
                    className={`flex items-center gap-2.5 rounded-[10px] border bg-card px-3 py-2.5 font-mono text-[12.5px] ${
                      f.sel && show(3) ? "border-brand" : "border-border"
                    }`}
                  >
                    <FileText className="size-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    <span className="truncate">{f.name}</span>
                    <span className="ml-auto shrink-0 text-[11px] text-muted-foreground">{f.when}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
          {show(4) && (
            <motion.div
              key="done"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex max-w-[92%] items-start gap-2.5 self-start rounded-2xl rounded-bl-md bg-surface-2 px-3.5 py-3 text-[15px]"
            >
              <CheckCircle2 className="mt-0.5 size-[18px] shrink-0 text-success" strokeWidth={1.75} aria-hidden="true" />
              <span>
                Done. <b>Form16_FY2024-25.pdf</b> is back in Documents. Checksum verified.
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <p className="label-mono px-5 pb-4 text-center text-[0.65rem] text-muted-foreground">
        Concept preview · example data · restore arrives in Phase 5
      </p>
    </div>
  );
}
