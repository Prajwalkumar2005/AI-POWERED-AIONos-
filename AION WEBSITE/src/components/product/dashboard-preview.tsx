import { Logo } from "@/components/brand/logo";
import { CountUp } from "@/components/motion/scroll-effects";

/** Concept design of the desktop app home screen (Phase 7). Always dark, like the product. */
const navItems = ["Home", "Storage", "Archive", "Ask", "Activity", "Rules"];

const tiles = [
  { label: "Memory", value: 7.4, decimals: 1, unit: "/ 16 GB", pct: 46 },
  { label: "CPU", value: 23, decimals: 0, unit: "%", pct: 23 },
  { label: "Disk C:", value: 164, decimals: 0, unit: "/ 256 GB", pct: 64 },
  { label: "In your Drive", value: 67, decimals: 0, unit: "GB · 1,284 files", pct: 100, lime: true },
];

const files = [
  { name: "Lectures_Sem3_recordings.zip", when: "Jun 2026", size: "1.9 GB" },
  { name: "Internship_project_old/", when: "May 2026", size: "812 MB" },
  { name: "IMG_2025_trip_raw/", when: "Aug 2026", size: "344 MB" },
  { name: "+ 211 more files", when: "", size: "158 MB" },
];

const apps = [
  { name: "Chrome · 23 tabs", size: "2.1 GB" },
  { name: "VS Code", size: "1.2 GB" },
  { name: "Teams", size: "860 MB", idle: true },
  { name: "Spotify", size: "310 MB" },
];

export function DashboardPreview() {
  return (
    <div className="overflow-x-auto rounded-[20px] border border-[#2a2a2a] bg-ink text-paper shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
      <div className="flex min-w-[880px]">
        <aside className="flex w-[190px] flex-col gap-1 border-r border-[#2a2a2a] bg-[#0f0f0f] p-4">
          <Logo className="mb-5 w-[120px] text-paper" />
          {navItems.map((n, i) => (
            <span
              key={n}
              className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-semibold ${
                i === 0 ? "bg-[#1c1c1c] text-paper" : "text-[#a1a1aa]"
              }`}
            >
              <span className={`size-1.5 rounded-full ${i === 0 ? "bg-lime" : "border-[1.5px] border-[#52525b]"}`} />
              {n}
            </span>
          ))}
          <div className="mt-auto rounded-xl border border-[#2a2a2a] bg-[#141414] p-3 text-xs text-[#a1a1aa]">
            <span className="label-mono mb-2 inline-block rounded-full border border-[#34d399] px-2 py-0.5 text-[0.6rem] text-[#34d399]">
              Local
            </span>
            <p>AI model runs on this laptop. Nothing leaves without your rules.</p>
          </div>
        </aside>

        <div className="flex flex-1 flex-col gap-4 p-6">
          <div className="flex items-end justify-between">
            <div>
              <p className="font-heading text-xl font-semibold">Good evening.</p>
              <p className="mt-1 text-sm text-[#a1a1aa]">Everything&apos;s in order. Last check 2 minutes ago.</p>
            </div>
            <span className="rounded-full border border-[#2a2a2a] px-4 py-2 text-sm font-bold">Ask AionOS…</span>
          </div>

          <div className="grid grid-cols-4 gap-3">
            {tiles.map((t) => (
              <div key={t.label} className="flex flex-col gap-1.5 rounded-xl border border-[#2a2a2a] bg-[#141414] p-4">
                <span className="label-mono text-[0.65rem] text-[#a1a1aa]">{t.label}</span>
                <span className={`font-heading text-2xl font-semibold tabular-nums ${t.lime ? "text-lime" : ""}`}>
                  <CountUp to={t.value} decimals={t.decimals} /> <small className="font-mono text-xs font-medium text-[#a1a1aa]">{t.unit}</small>
                </span>
                <div className="h-1.5 overflow-hidden rounded-full bg-[#2a2a2a]">
                  <div className={`h-full rounded-full ${t.lime ? "bg-[#34d399]" : "bg-lime"}`} style={{ width: `${t.pct}%` }} />
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-[1.25fr_1fr] gap-3">
            <div className="flex flex-col rounded-xl border border-[#2a2a2a] bg-[#141414] p-4">
              <div className="mb-2 flex items-center justify-between">
                <span className="font-bold">Ready to free 3.2 GB</span>
                <span className="label-mono rounded-full border border-[#60a5fa] px-2 py-0.5 text-[0.6rem] text-[#60a5fa]">Dry run</span>
              </div>
              {files.map((f) => (
                <div key={f.name} className="flex items-center gap-3 border-b border-[#2a2a2a] py-2 last:border-0">
                  <span className="flex-1 truncate font-mono text-[13px]">{f.name}</span>
                  <span className="font-mono text-xs text-[#a1a1aa]">{f.when}</span>
                  <span className="w-16 text-right font-mono text-xs text-[#a1a1aa]">{f.size}</span>
                </div>
              ))}
              <div className="mt-3 flex gap-2">
                <span className="rounded-full bg-lime px-4 py-2 text-sm font-bold text-ink">Archive 214 files</span>
                <span className="rounded-full border border-[#2a2a2a] px-4 py-2 text-sm font-bold">Review</span>
              </div>
            </div>
            <div className="flex flex-col rounded-xl border border-[#2a2a2a] bg-[#141414] p-4">
              <span className="mb-2 font-bold">Apps using memory</span>
              {apps.map((a) => (
                <div key={a.name} className="flex items-center gap-3 border-b border-[#2a2a2a] py-2 last:border-0">
                  <span className="flex-1 truncate font-mono text-[13px]">{a.name}</span>
                  {a.idle ? (
                    <span className="label-mono rounded-full border border-[#fbbf24] px-2 py-0.5 text-[0.6rem] text-[#fbbf24]">Idle 3 h</span>
                  ) : null}
                  <span className="font-mono text-xs text-[#a1a1aa]">{a.size}</span>
                </div>
              ))}
              <p className="mt-auto pt-3 text-xs text-[#a1a1aa]">
                Suspend Teams to free 860 MB? <b className="text-lime">Suspend</b>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
