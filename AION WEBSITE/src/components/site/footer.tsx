import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { nav, site } from "@/lib/site";
import { FounderAvatar } from "./founder-avatar";
import { GithubIcon, LinkedinIcon } from "./icons";

const linkCls = "text-[15px] font-semibold text-muted-foreground transition-colors hover:text-foreground";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border pt-20">
      <div className="container-page">
        <div className="grid gap-12 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
          {/* Brand + founder */}
          <div className="flex flex-col gap-5">
            <Logo className="w-[160px] text-foreground" />
            <p className="max-w-[30ch] text-muted-foreground">
              An AI layer that looks after your computer. {site.privacyLine}
            </p>
            <a
              href={site.links.linkedin}
              className="group flex w-fit items-center gap-3 rounded-2xl border border-border bg-card p-3 pr-4 transition-colors hover:border-brand"
            >
              <FounderAvatar size={44} />
              <span className="flex flex-col">
                <span className="label-mono text-[0.62rem] text-muted-foreground">Built by</span>
                <span className="whitespace-nowrap font-heading text-[15px] font-semibold uppercase tracking-wide">{site.founderFullName}</span>
              </span>
              <LinkedinIcon className="ml-2 size-4 text-muted-foreground transition-colors group-hover:text-brand" />
            </a>
          </div>

          <nav aria-label="Product" className="flex flex-col gap-3">
            <span className="label-mono mb-1 text-muted-foreground">Product</span>
            {nav.map((item) => (
              <Link key={item.href} href={`/${item.href}`} className={linkCls}>
                {item.label}
              </Link>
            ))}
          </nav>

          <nav aria-label="Follow" className="flex flex-col gap-3">
            <span className="label-mono mb-1 text-muted-foreground">Follow the build</span>
            <a href={site.links.linkedin} className={`${linkCls} inline-flex items-center gap-2`}>
              <LinkedinIcon className="size-4" /> LinkedIn <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
            <a href={site.links.github} className={`${linkCls} inline-flex items-center gap-2`}>
              <GithubIcon className="size-4" /> GitHub <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          </nav>

          <nav aria-label="Legal" className="flex flex-col gap-3">
            <span className="label-mono mb-1 text-muted-foreground">More</span>
            <Link href="/#waitlist" className={linkCls}>
              Join the waitlist
            </Link>
            <Link href="/privacy" className={linkCls}>
              Privacy policy
            </Link>
            <span className="text-[15px] text-muted-foreground">Open source · MIT</span>
          </nav>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-3 border-t border-border py-6 text-sm text-muted-foreground">
          <span>
            © 2026 AionOS by{" "}
            <a href={site.links.linkedin} className="font-semibold uppercase tracking-wide text-foreground hover:text-brand">
              {site.founderFullName}
            </a>
          </span>
          <span>Made with care in India</span>
        </div>
      </div>

      {/* Oversized wordmark peeking from the bottom edge */}
      <div aria-hidden="true" className="pointer-events-none select-none px-5 opacity-[0.07]">
        <Logo className="mx-auto -mb-[3.5%] w-full max-w-[1400px] text-foreground" title="" />
      </div>
    </footer>
  );
}
