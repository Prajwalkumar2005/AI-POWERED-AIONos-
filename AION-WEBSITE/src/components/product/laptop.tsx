import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * A plain, unbranded laptop drawn in CSS. The screen is 16:10 and is a size container,
 * so content inside can use cqw units and scale with the laptop.
 */
export function Laptop({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("relative mx-auto w-full px-[6%]", className)}>
      <div className="relative rounded-t-[14px] rounded-b-[4px] border border-[#2e2e2e] bg-[#161616] p-[2.4%] pb-[3.2%] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.55)]">
        <span aria-hidden="true" className="absolute left-1/2 top-[1.1%] size-[5px] -translate-x-1/2 rounded-full bg-[#2f2f2f]" />
        <div
          className="relative aspect-[16/10] overflow-hidden rounded-[3px] bg-ink text-paper"
          style={{ containerType: "inline-size" }}
        >
          {children}
        </div>
      </div>
      <div aria-hidden="true" className="relative -mx-[6%] h-[clamp(9px,1.6vw,16px)] rounded-b-[16px] bg-gradient-to-b from-[#d6d6da] to-[#9c9ca4]">
        <span className="absolute left-1/2 top-0 h-[38%] w-[15%] -translate-x-1/2 rounded-b-[8px] bg-[#86868e]" />
      </div>
    </div>
  );
}
