import Link from "next/link";
import { LogoIcon } from "@/components/brand/logo";
import { buttonClass } from "@/components/site/button-link";

export default function NotFound() {
  return (
    <main className="container-page flex flex-1 flex-col items-start justify-center gap-6 py-32">
      <LogoIcon className="size-14" />
      <p className="label-mono text-muted-foreground">404</p>
      <h1 className="text-[clamp(2rem,5vw,3rem)] font-bold leading-tight">This page doesn&apos;t exist.</h1>
      <p className="max-w-[52ch] text-lg text-muted-foreground">The link may be old or mistyped. Everything else is still switched on.</p>
      <Link href="/" className={buttonClass("primary", "lg")}>
        Back to the home page
      </Link>
    </main>
  );
}
