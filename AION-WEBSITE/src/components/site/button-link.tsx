import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "dark" | "ghost";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full border font-bold whitespace-nowrap transition-colors disabled:pointer-events-none disabled:opacity-60 [&_svg]:shrink-0";

const variants: Record<Variant, string> = {
  primary: "border-lime bg-lime text-ink hover:border-[#d4fa5a] hover:bg-[#d4fa5a]",
  outline: "border-border bg-transparent text-foreground hover:border-foreground",
  dark: "border-ink bg-ink text-paper hover:bg-[#262626]",
  ghost: "border-transparent text-muted-foreground hover:text-foreground",
};

const sizes: Record<Size, string> = {
  sm: "h-10 px-4 text-sm",
  md: "h-12 px-5 text-[15px]",
  lg: "h-[52px] px-6 text-[15px]",
};

/** Brand button styles, usable on <a>, <Link> or <button>. One primary (lime) button per view. */
export function buttonClass(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cn(base, variants[variant], sizes[size], className);
}
