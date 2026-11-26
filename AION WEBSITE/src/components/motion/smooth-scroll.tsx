"use client";

import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";

/** Site-wide smooth scrolling. Anchor links glide to their section, offset for the sticky header. */
export function SmoothScroll() {
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.1,
        anchors: { offset: -76 },
        respectReducedMotion: true,
        autoRaf: true,
      }}
    />
  );
}
