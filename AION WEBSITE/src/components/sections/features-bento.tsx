import { CheckCircle2, FileText, RotateCcw } from "lucide-react";
import type { ReactNode } from "react";
import { SpotlightCard } from "@/components/motion/spotlight-card";
import { IconTile } from "@/components/site/icons";
import { StatusPill } from "@/components/site/status-pill";
import { features } from "@/lib/content";
import { cn } from "@/lib/utils";

/**
 * Features as a bento grid. Each card carries a small concept preview of that feature.
 * Previews use example data and are hidden from screen readers (the card text says it all).
 */

/* ---------- small preview pieces ---------- */

function Panel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div aria-hidden="true" className={cn("mt-6 rounded-2xl border border-border bg-background/60 p-4 text-sm", className)}>
      {children}
    </div>
  );
}

function Bar({ pct, tone = "lime" }: { pct: number; tone?: "lime" | "warn" | "muted" }) {
  return (
    <div className="h-1.5 overflow-hidden rounded-full bg-border">
      <div
        className={cn("h-full rounded-full", tone === "lime" && "bg-lime", tone === "warn" && "bg-warning", tone === "muted" && "bg-muted-foreground/50")}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

function ResourcePreview() {
  const apps = [
    { name: "Chrome · 23 tabs", size: "2.1 GB", pct: 72 },
    { name: "VS Code", size: "1.2 GB", pct: 44 },
    { name: "Teams", size: "860 MB", pct: 30, idle: true },
  ];
  return (
    <Panel>
      <div className="mb-3 flex items-center justify-between">
        <span className="label-mono text-[0.65rem] text-muted-foreground">Memory by app</span>
        <span className="font-mono text-xs tabular-nums text-muted-foreground">7.4 / 16 GB</span>
      </div>
      <div className="flex flex-col gap-3">
        {apps.map((a) => (
          <div key={a.name} className="flex flex-col gap-1.5">
            <div className="flex items-center gap-2 font-mono text-xs">
              <span className="truncate">{a.name}</span>
              {a.idle ? (
                <span className="label-mono rounded-full border border-warning px-1.5 py-px text-[0.58rem] text-warning">Idle 3 h</span>
              ) : null}
              <span className="ml-auto tabular-nums text-muted-foreground">{a.size}</span>
            </div>
            <Bar pct={a.pct} tone={a.idle ? "warn" : "lime"} />
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-between rounded-xl bg-surface-2 px-3 py-2.5 text-xs">
        <span>Suspend Teams to free 860 MB?</span>
        <span className="rounded-full bg-lime px-3 py-1 font-bold text-ink">Suspend</span>
      </div>
    </Panel>
  );
}

function ArchivePreview() {
  const steps = [
    { label: "Scan", done: true },
    { label: "Ask", done: true },
    { label: "Verify", active: true },
    { label: "Free", done: false },
  ];
  return (
    <Panel>
      <div className="flex items-center gap-3 rounded-xl bg-surface-2 px-3 py-2.5">
        <FileText className="size-4 shrink-0 text-muted-foreground" strokeWidth={1.75} />
        <span className="truncate font-mono text-xs">Lectures_Sem3_recordings.zip</span>
        <span className="ml-auto shrink-0 font-mono text-xs text-muted-foreground">1.9 GB</span>
      </div>
      <div className="mt-4 grid grid-cols-4 gap-2">
        {steps.map((s) => (
          <div key={s.label} className="flex flex-col gap-2">
            <div className={cn("h-1.5 rounded-full", s.done ? "bg-lime" : s.active ? "bg-lime/50" : "bg-border")} />
            <span className={cn("label-mono text-[0.6rem]", s.active ? "text-brand" : "text-muted-foreground")}>{s.label}</span>
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-center gap-2 font-mono text-xs text-success">
        <CheckCircle2 className="size-4" strokeWidth={1.75} />
        SHA-256 match · copy safe in your Drive
      </div>
    </Panel>
  );
}

function AskPreview() {
  return (
    <Panel className="flex flex-col gap-2.5">
      <div className="self-end rounded-2xl rounded-br-md bg-lime px-3 py-2 text-xs font-semibold text-ink">Bring back my tax form</div>
      <div className="flex items-center gap-2 self-start rounded-2xl rounded-bl-md bg-surface-2 px-3 py-2 font-mono text-[11px]">
        <FileText className="size-3.5 shrink-0" strokeWidth={1.75} />
        Form16_FY2024-25.pdf
      </div>
    </Panel>
  );
}

function ActivityPreview() {
  const parts = [
    { app: "VS Code", time: "4 h 10 m", pct: 56, cls: "bg-lime" },
    { app: "Chrome", time: "1 h 30 m", pct: 24, cls: "bg-lime/55" },
    { app: "Teams", time: "40 m", pct: 12, cls: "bg-lime/25" },
  ];
  return (
    <Panel>
      <span className="label-mono text-[0.65rem] text-muted-foreground">Tuesday</span>
      <div className="mt-2 flex h-3 gap-1 overflow-hidden rounded-full">
        {parts.map((p) => (
          <div key={p.app} className={cn("h-full rounded-full", p.cls)} style={{ width: `${p.pct}%` }} />
        ))}
      </div>
      <div className="mt-3 flex flex-col gap-1 font-mono text-[11px]">
        {parts.map((p) => (
          <div key={p.app} className="flex justify-between">
            <span>{p.app}</span>
            <span className="text-muted-foreground">{p.time}</span>
          </div>
        ))}
      </div>
    </Panel>
  );
}

function AssistantPreview() {
  return (
    <Panel className="flex flex-col gap-2.5">
      <div className="self-end rounded-2xl rounded-br-md bg-lime px-3 py-2 text-xs font-semibold text-ink">Why is my laptop slow?</div>
      <div className="self-start rounded-2xl rounded-bl-md bg-surface-2 px-3 py-2 text-xs leading-relaxed">
        Chrome has 23 tabs open using 2.1 GB, and Teams has been idle for 3 hours. Suspend Teams?
      </div>
    </Panel>
  );
}

function UndoPreview() {
  const rows = [
    { what: "Moved 12 files to your Drive", when: "2 min ago", undo: true },
    { what: "Suspended Teams (idle 3 h)", when: "1 h ago", undo: false },
  ];
  return (
    <Panel className="flex flex-col gap-2">
      {rows.map((r) => (
        <div key={r.what} className="flex items-center gap-3 rounded-xl bg-surface-2 px-3 py-2.5 text-xs">
          <span className="truncate">{r.what}</span>
          <span className="ml-auto shrink-0 font-mono text-[11px] text-muted-foreground">{r.when}</span>
          <span
            className={cn(
              "inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-1 font-bold",
              r.undo ? "border-brand text-brand" : "border-border text-muted-foreground",
            )}
          >
            <RotateCcw className="size-3" strokeWidth={2} />
            Undo
          </span>
        </div>
      ))}
    </Panel>
  );
}

const previews: Record<string, ReactNode> = {
  F1: <ResourcePreview />,
  F2: <ArchivePreview />,
  F3: <AskPreview />,
  F4: <ActivityPreview />,
  F5: <AssistantPreview />,
  F6: <UndoPreview />,
};

/* Bento placement on large screens (6 columns): wide, narrow / narrow, wide / half, half. */
const span: Record<string, string> = {
  F1: "lg:col-span-4",
  F3: "lg:col-span-2",
  F4: "lg:col-span-2",
  F2: "lg:col-span-4",
  F5: "lg:col-span-3",
  F6: "lg:col-span-3",
};
const order = ["F1", "F3", "F4", "F2", "F5", "F6"];

export function FeaturesBento() {
  const byId = Object.fromEntries(features.map((f) => [f.id, f]));
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
      {order.map((id, i) => {
        const f = byId[id];
        return (
          <SpotlightCard key={id} delay={(i % 2) * 0.08} className={span[id]}>
            <div className="flex items-center gap-3">
              <IconTile name={f.icon} />
              <span className="font-mono text-xs text-muted-foreground">{f.id}</span>
              <StatusPill status={f.status} className="ml-auto" />
            </div>
            <h3 className="mt-5 text-xl font-semibold tracking-[-0.01em]">{f.title}</h3>
            <p className="mt-2 max-w-[52ch] text-muted-foreground">{f.body}</p>
            <div className="mt-auto">{previews[id]}</div>
          </SpotlightCard>
        );
      })}
    </div>
  );
}
