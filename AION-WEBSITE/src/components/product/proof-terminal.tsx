"use client";

import { useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Real terminal output from the founder's laptop, copied as-is (Windows PowerShell, 6 Dec 2026).
 * Rule: nothing here is invented. Update it from a real run when new phases land.
 */
type Line = { t: string; kind?: "cmd" | "ok" | "dim" | "hi" };

const tabs: { id: string; label: string; note: string; lines: Line[] }[] = [
  {
    id: "monitor",
    label: "Day 4 · monitor",
    note: "core/monitor.py reading the founder's own laptop.",
    lines: [
      { t: "python -m playground.day4_psutil", kind: "cmd" },
      { t: "=== AionOS System Health ===", kind: "hi" },
      { t: "RAM  : 14.7 GB / 15.7 GB used (93.5%)" },
      { t: "CPU  : 28.9% busy, 14 cores / 20 threads" },
      { t: "Disk : 434.9 GB / 463.4 GB used (93.9%), 28.5 GB free on C:\\" },
    ],
  },
  {
    id: "tests",
    label: "Tests",
    note: "The same tests run on every push in GitHub Actions.",
    lines: [
      { t: "pytest -v", kind: "cmd" },
      { t: "collected 8 items", kind: "dim" },
      { t: "tests/test_fileutils.py::test_age_in_days PASSED" },
      { t: "tests/test_fileutils.py::test_find_old_files_only_returns_old PASSED" },
      { t: "tests/test_monitor.py::test_get_ram_is_sensible PASSED" },
      { t: "tests/test_monitor.py::test_get_cpu_is_sensible PASSED" },
      { t: "tests/test_monitor.py::test_get_disk_is_sensible PASSED" },
      { t: "tests/test_monitor.py::test_snapshot_has_all_parts PASSED" },
      { t: "tests/test_monitor.py::test_format_gb PASSED" },
      { t: "tests/test_smoke.py::test_psutil_reports_ram PASSED" },
      { t: "8 passed in 1.19s", kind: "ok" },
    ],
  },
  {
    id: "scanner",
    label: "Day 3 · scanner",
    note: "Run on a test folder of dummy files. Read-only: nothing is moved or deleted.",
    lines: [
      { t: "python -m playground.show_old_files", kind: "cmd" },
      { t: "old_photo.jpg           400 days  2.93 MB" },
      { t: "tax_2023.pdf            200 days  0.49 MB" },
      { t: "meeting.txt             120 days  0.01 MB" },
      { t: "" },
      { t: "3 old files found, 3.43 MB can be freed!", kind: "ok" },
    ],
  },
];

export function ProofTerminal({ repoUrl }: { repoUrl: string }) {
  const [tab, setTab] = useState(0);
  const [shown, setShown] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -20% 0px" });
  const reduce = useReducedMotion();
  const lines = tabs[tab].lines;
  const visible = reduce ? lines.length : shown;

  const openTab = (i: number) => {
    setShown(0);
    setTab(i);
  };

  // Print the lines one after another, like a real run.
  useEffect(() => {
    if (!inView || reduce) return;
    let n = 0;
    const id = window.setInterval(() => {
      n += 1;
      setShown(n);
      if (n >= lines.length) window.clearInterval(id);
    }, 160);
    return () => window.clearInterval(id);
  }, [tab, inView, reduce, lines.length]);

  return (
    <div ref={ref} className="overflow-hidden rounded-[16px] border border-[#2a2a2a] bg-ink text-paper shadow-[0_24px_60px_-30px_rgba(0,0,0,0.6)]">
      <div className="flex flex-wrap items-center gap-2 border-b border-[#2a2a2a] px-4 py-3">
        <span aria-hidden="true" className="mr-2 flex gap-1.5">
          <span className="size-2.5 rounded-full bg-[#3f3f46]" />
          <span className="size-2.5 rounded-full bg-[#3f3f46]" />
          <span className="size-2.5 rounded-full bg-lime" />
        </span>
        <div role="tablist" aria-label="Real terminal output" className="flex flex-wrap gap-1">
          {tabs.map((t, i) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={tab === i}
              onClick={() => openTab(i)}
              className={cn(
                "rounded-full px-3 py-1 font-mono text-[12px] transition-colors",
                tab === i ? "bg-lime text-ink" : "text-[#a1a1aa] hover:text-paper",
              )}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <pre
        role="tabpanel"
        className="min-h-[300px] overflow-x-auto px-5 py-5 font-mono text-[12.5px] leading-[1.75] sm:text-[13px]"
        aria-label={tabs[tab].note}
      >
        {lines.map((l, i) => (
          <div
            key={`${tab}-${i}`}
            className={cn(
              "whitespace-pre transition-opacity duration-200",
              i < visible ? "opacity-100" : "opacity-0",
              l.kind === "ok" && "text-lime",
              l.kind === "dim" && "text-[#71717a]",
              l.kind === "hi" && "text-paper font-semibold",
              !l.kind && "text-[#d4d4d8]",
            )}
          >
            {l.kind === "cmd" ? (
              <>
                <span className="text-[#71717a]">PS C:\AIPOWEROS&gt; </span>
                <span className="text-paper">{l.t}</span>
              </>
            ) : (
              l.t || " "
            )}
          </div>
        ))}
        {visible >= lines.length && (
          <div>
            <span className="text-[#71717a]">PS C:\AIPOWEROS&gt; </span>
            <span className="inline-block h-[1.05em] w-[0.55em] translate-y-[0.18em] animate-pulse bg-lime" />
          </div>
        )}
      </pre>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#2a2a2a] px-5 py-3 font-mono text-[11.5px] text-[#a1a1aa]">
        <span>{tabs[tab].note}</span>
        <a href={repoUrl} className="text-lime underline-offset-4 hover:underline">
          Read the code on GitHub →
        </a>
      </div>
    </div>
  );
}
