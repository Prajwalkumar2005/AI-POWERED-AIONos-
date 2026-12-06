import { Logo } from "@/components/brand/logo";
import { ZoomOnScroll } from "@/components/motion/scroll-effects";
import { Laptop } from "./laptop";

/**
 * The AionOS home screen on a drawn laptop, on a dark stage with a soft lime glow.
 * No stock photo: everything here is code. Sizes inside the screen use cqw (% of screen width).
 */
export function InContextPhoto() {
  return (
    <figure className="relative overflow-hidden rounded-[24px] border border-border bg-ink">
      <ZoomOnScroll>
        <div className="relative flex items-center justify-center px-[8%] pb-[7%] pt-[8%]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(60% 55% at 50% 42%, rgba(198,244,50,0.16), transparent 70%), radial-gradient(90% 60% at 50% 100%, rgba(255,255,255,0.05), transparent 70%)",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage: "linear-gradient(#fafafa 1px, transparent 1px), linear-gradient(90deg, #fafafa 1px, transparent 1px)",
              backgroundSize: "44px 44px",
              maskImage: "radial-gradient(70% 70% at 50% 45%, black, transparent)",
            }}
          />
          <Laptop className="relative max-w-[760px]">
            <HomeScreen />
          </Laptop>
        </div>
      </ZoomOnScroll>
      <figcaption className="label-mono absolute bottom-3 left-4 rounded bg-black/55 px-2 py-1 text-[0.62rem] text-paper/80">
        UI: concept, example data
      </figcaption>
      <span className="sr-only">A laptop showing the AionOS home screen: memory, disk and space freed, with 3.2 GB ready to free.</span>
    </figure>
  );
}

function HomeScreen() {
  return (
    <div aria-hidden="true" className="flex h-full flex-col" style={{ padding: "3.6cqw 4.1cqw", gap: "2.6cqw" }}>
      <div className="flex items-center justify-between">
        <span className="block" style={{ width: "19cqw" }}>
          <Logo className="w-full text-paper" title="" />
        </span>
        <span className="rounded-full border border-lime font-mono uppercase text-lime" style={{ fontSize: "1.5cqw", padding: "0.5cqw 1.5cqw" }}>
          On
        </span>
      </div>
      <p className="font-heading font-semibold leading-tight" style={{ fontSize: "3.7cqw" }}>
        Good evening.
        <br />
        <span className="text-[#a1a1aa]">Everything&apos;s in order.</span>
      </p>
      <div className="grid grid-cols-3" style={{ gap: "1.8cqw" }}>
        {[
          { l: "Memory", v: "7.4", u: "/16 GB", p: 46 },
          { l: "Disk C:", v: "164", u: "/256 GB", p: 64 },
          { l: "Freed", v: "67 GB", u: "", p: 100, lime: true },
        ].map((t) => (
          <div key={t.l} className="flex flex-col rounded-[1.3cqw] border border-[#2a2a2a] bg-[#141414]" style={{ padding: "1.8cqw", gap: "0.9cqw" }}>
            <span className="font-mono uppercase text-[#a1a1aa]" style={{ fontSize: "1.4cqw" }}>
              {t.l}
            </span>
            <span className={`font-heading font-semibold ${t.lime ? "text-lime" : ""}`} style={{ fontSize: "2.9cqw" }}>
              {t.v} <small className="font-mono text-[#a1a1aa]" style={{ fontSize: "1.4cqw" }}>{t.u}</small>
            </span>
            <span className="block overflow-hidden rounded-full bg-[#2a2a2a]" style={{ height: "0.65cqw" }}>
              <span className={`block h-full ${t.lime ? "bg-[#34d399]" : "bg-lime"}`} style={{ width: `${t.p}%` }} />
            </span>
          </div>
        ))}
      </div>
      <div className="mt-auto flex items-center justify-between rounded-[1.3cqw] bg-[#1c1c1c]" style={{ padding: "1.8cqw 2.3cqw", fontSize: "1.85cqw" }}>
        <span>Ready to free 3.2 GB from 214 old files</span>
        <span className="rounded-full bg-lime font-bold text-ink" style={{ padding: "0.65cqw 2cqw" }}>
          Review
        </span>
      </div>
    </div>
  );
}
