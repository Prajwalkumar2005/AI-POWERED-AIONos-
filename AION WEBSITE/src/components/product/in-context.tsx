import Image from "next/image";
import { Logo } from "@/components/brand/logo";
import { ZoomOnScroll } from "@/components/motion/scroll-effects";
import nightDesk from "../../../public/images/night-desk.jpg";

/**
 * Brand photo (3:2) with the AionOS home screen placed on the laptop's blank screen.
 * The screen sits at fixed percentages of the photo, so the frame keeps a 3:2 ratio.
 * Sizes inside the screen use container query units (cqw) so they scale with the photo.
 */
export function InContextPhoto() {
  return (
    <figure className="relative overflow-hidden rounded-[24px] border border-border" style={{ containerType: "inline-size" }}>
      <ZoomOnScroll>
      <div className="relative aspect-[3/2]">
        <Image
          src={nightDesk}
          alt="A laptop on a wooden desk at night, lit by a desk lamp, showing the AionOS home screen."
          fill
          sizes="(max-width: 1120px) 100vw, 1120px"
          className="object-cover"
          placeholder="blur"
        />
        <div
          aria-hidden="true"
          className="absolute flex flex-col overflow-hidden rounded-[0.4cqw] bg-ink text-paper"
          style={{ left: "28.6%", top: "27.4%", width: "39.2%", height: "36.6%", padding: "1.4cqw 1.6cqw", gap: "1cqw" }}
        >
          <div className="flex items-center justify-between">
            <span className="block" style={{ width: "7.5cqw" }}>
              <Logo className="w-full text-paper" title="" />
            </span>
            <span
              className="rounded-full border border-lime font-mono uppercase text-lime"
              style={{ fontSize: "0.6cqw", padding: "0.2cqw 0.6cqw" }}
            >
              On
            </span>
          </div>
          <p className="font-heading font-semibold leading-tight" style={{ fontSize: "1.45cqw" }}>
            Good evening.
            <br />
            <span className="text-[#a1a1aa]">Everything&apos;s in order.</span>
          </p>
          <div className="grid grid-cols-3" style={{ gap: "0.7cqw" }}>
            {[
              { l: "Memory", v: "7.4", u: "/16 GB", p: 46 },
              { l: "Disk C:", v: "164", u: "/256 GB", p: 64 },
              { l: "Freed", v: "67 GB", u: "", p: 100, lime: true },
            ].map((t) => (
              <div key={t.l} className="flex flex-col rounded-[0.5cqw] border border-[#2a2a2a] bg-[#141414]" style={{ padding: "0.7cqw", gap: "0.35cqw" }}>
                <span className="font-mono uppercase text-[#a1a1aa]" style={{ fontSize: "0.55cqw" }}>
                  {t.l}
                </span>
                <span className={`font-heading font-semibold ${t.lime ? "text-lime" : ""}`} style={{ fontSize: "1.15cqw" }}>
                  {t.v} <small className="font-mono text-[#a1a1aa]" style={{ fontSize: "0.55cqw" }}>{t.u}</small>
                </span>
                <span className="block overflow-hidden rounded-full bg-[#2a2a2a]" style={{ height: "0.25cqw" }}>
                  <span className={`block h-full ${t.lime ? "bg-[#34d399]" : "bg-lime"}`} style={{ width: `${t.p}%` }} />
                </span>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between rounded-[0.5cqw] bg-[#1c1c1c]" style={{ padding: "0.7cqw 0.9cqw", fontSize: "0.72cqw" }}>
            <span>Ready to free 3.2 GB from 214 old files</span>
            <span className="rounded-full bg-lime font-bold text-ink" style={{ padding: "0.25cqw 0.8cqw" }}>
              Review
            </span>
          </div>
        </div>
      </div>
      </ZoomOnScroll>
      <figcaption className="label-mono absolute bottom-3 left-4 rounded bg-black/55 px-2 py-1 text-[0.62rem] text-paper/80">
        Photo: Avtar Singh / Unsplash · UI: concept, example data
      </figcaption>
    </figure>
  );
}
