"use client";

import { Moon, Sun } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";

const subscribe = () => () => {};
const FADE_MS = 400;
let fadeTimer: number | undefined;

/**
 * One source of truth for both theme controls (navbar button and logo switch).
 * next-themes keeps the choice in localStorage ("theme"), so it survives a refresh.
 * While switching, html.theme-switching fades colours for FADE_MS (see globals.css).
 */
export function useThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const reduce = useReducedMotion();
  // Render a stable state on the server, the real one after hydration.
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);
  const isDark = !mounted || resolvedTheme !== "light";

  const toggle = () => {
    const root = document.documentElement;
    if (!reduce) {
      root.classList.add("theme-switching");
      window.clearTimeout(fadeTimer);
      fadeTimer = window.setTimeout(() => root.classList.remove("theme-switching"), FADE_MS + 50);
    }
    setTheme(isDark ? "light" : "dark");
  };

  return { isDark, mounted, toggle };
}

export function ThemeToggle() {
  const { isDark, toggle } = useThemeToggle();

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="grid size-10 place-items-center rounded-full border border-border text-foreground transition-colors hover:border-foreground"
    >
      {isDark ? <Sun className="size-[18px]" strokeWidth={1.75} /> : <Moon className="size-[18px]" strokeWidth={1.75} />}
    </button>
  );
}

/**
 * The lime switch from the AionOS logo, as a theme toggle. Drawn in the logo's own geometry
 * (viewBox of the switch alone: 71 x 47), and laid over the logo at the exact same spot.
 * Light mode: knob on the right ("lights on") with a sun. Dark mode: knob on the left with a moon.
 */
export function LogoThemeSwitch({ className }: { className?: string }) {
  const { isDark, toggle } = useThemeToggle();
  const reduce = useReducedMotion();
  const spring = reduce ? { duration: 0 } : { type: "spring" as const, stiffness: 520, damping: 34, mass: 0.7 };
  const knobX = isDark ? 23.5 : 47.5;

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Lights on" : "Lights off"}
      className={cn(
        "group absolute cursor-pointer rounded-full outline-none transition-[filter,transform] duration-300",
        "hover:scale-[1.06] hover:drop-shadow-[0_0_7px_rgba(198,244,50,0.75)] active:scale-95",
        "focus-visible:drop-shadow-[0_0_7px_rgba(198,244,50,0.9)] focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        className,
      )}
      // Position of the switch inside the 280 x 54 logo: x 64..135, y 3.5..50.5.
      style={{ left: `${(64 / 280) * 100}%`, top: `${(3.5 / 54) * 100}%`, width: `${(71 / 280) * 100}%`, height: `${(47 / 54) * 100}%` }}
    >
      <svg viewBox="0 0 71 47" className="block size-full overflow-visible" aria-hidden="true">
        <rect width="71" height="47" rx="23.5" fill="#C6F432" />
        <motion.g initial={false} animate={{ x: knobX }} transition={spring}>
          <circle cx="0" cy="23.5" r="15.5" fill="#0A0A0A" />
          {/* Sun (light mode) */}
          <motion.g
            initial={false}
            animate={{ opacity: isDark ? 0 : 1, rotate: isDark ? -90 : 0, scale: isDark ? 0.5 : 1 }}
            transition={reduce ? { duration: 0 } : { duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            fill="none"
            stroke="#C6F432"
            strokeWidth="2.2"
            strokeLinecap="round"
          >
            <circle cx="0" cy="23.5" r="4.2" fill="#C6F432" stroke="none" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
              <line key={a} x1="0" y1="15.6" x2="0" y2="13.4" transform={`rotate(${a} 0 23.5)`} />
            ))}
          </motion.g>
          {/* Moon (dark mode) */}
          <motion.path
            initial={false}
            animate={{ opacity: isDark ? 1 : 0, rotate: isDark ? 0 : 90, scale: isDark ? 1 : 0.5 }}
            transition={reduce ? { duration: 0 } : { duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            d="M2.6 16.4a7.6 7.6 0 1 0 5 12.2 6.2 6.2 0 0 1-5-12.2Z"
            fill="#C6F432"
          />
        </motion.g>
      </svg>
    </button>
  );
}
