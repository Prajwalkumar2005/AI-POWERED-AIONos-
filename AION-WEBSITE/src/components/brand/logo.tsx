import { useId } from "react";
import { cn } from "@/lib/utils";

/**
 * AionOS wordmark: AI + lime switch (ON) + N + "OS" cut out of a solid system block.
 * Letters and the OS block use currentColor; the switch is always lime with a black knob.
 */
export function Logo({
  className,
  title = "AionOS",
  variant = "default",
  hideSwitch = false,
}: {
  className?: string;
  title?: string;
  /** "on-lime" flips the switch to black with a lime knob, for lime backgrounds. */
  variant?: "default" | "on-lime";
  /** Leave out the lime switch, so an interactive one (LogoThemeSwitch) can sit in its place. */
  hideSwitch?: boolean;
}) {
  const id = useId().replace(/:/g, "");
  const maskId = `os-${id}`;
  const pill = variant === "on-lime" ? "#0A0A0A" : "#C6F432";
  const knob = variant === "on-lime" ? "#C6F432" : "#0A0A0A";

  return (
    <svg
      viewBox="0 0 280 54"
      role="img"
      aria-label={title}
      className={cn("h-auto", className)}
    >
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M7 47 22 7l15 40M12 34h20" />
        <path d="M51 7v40" />
        <path d="M149 47V7l30 40V7" />
      </g>
      {!hideSwitch && (
        <>
          <rect x="64" y="3.5" width="71" height="47" rx="23.5" fill={pill} />
          <circle cx="111.5" cy="27" r="15.5" fill={knob} />
        </>
      )}
      <mask id={maskId}>
        <rect x="192" y="3.5" width="82" height="47" rx="9" fill="#fff" />
        <g
          fill="none"
          stroke="#000"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="220" cy="27" r="12.7" />
          <path d="M257.9 17.45C255.4 13 243.9 12.4 243.3 19.4C242.6 26.4 257.3 25.1 257.3 32.7C257.3 41 244.5 41 242 35.3" />
        </g>
      </mask>
      <rect
        x="192"
        y="3.5"
        width="82"
        height="47"
        rx="9"
        fill="currentColor"
        mask={`url(#${maskId})`}
      />
    </svg>
  );
}

/** The app icon: the switch on its own. */
export function LogoIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
      <rect width="64" height="64" rx="14" fill="#0A0A0A" />
      <rect x="9" y="19" width="46" height="26" rx="13" fill="#C6F432" />
      <circle cx="42" cy="32" r="8.5" fill="#0A0A0A" />
    </svg>
  );
}
