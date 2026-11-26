"use client";

import Image from "next/image";
import { useState } from "react";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * Founder photo from public/images/founder.jpg. Until that file exists (or if it fails to load),
 * it shows the initials on a lime circle, so the layout never breaks.
 */
export function FounderAvatar({ size = 56, className }: { size?: number; className?: string }) {
  const [failed, setFailed] = useState(false);
  const initials = site.founderFullName
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <span
      className={cn("relative inline-grid shrink-0 place-items-center overflow-hidden rounded-full bg-lime ring-2 ring-border", className)}
      style={{ width: size, height: size }}
    >
      {failed ? (
        <span className="font-heading font-bold text-ink" style={{ fontSize: size * 0.36 }} aria-hidden="true">
          {initials}
        </span>
      ) : (
        <Image
          src={site.founderPhoto}
          alt={`${site.founderFullName}, founder of AionOS`}
          width={size * 2}
          height={size * 2}
          className="size-full object-cover"
          onError={() => setFailed(true)}
        />
      )}
      {failed ? <span className="sr-only">{site.founderFullName}</span> : null}
    </span>
  );
}
