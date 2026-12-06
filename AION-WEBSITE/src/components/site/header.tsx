"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import { useState } from "react";
import { Logo } from "@/components/brand/logo";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { nav, site } from "@/lib/site";
import { GithubIcon } from "./icons";
import { LogoThemeSwitch, ThemeToggle } from "./theme-toggle";
import { buttonClass } from "./button-link";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="container-page flex h-[68px] items-center gap-6">
        <div className="relative w-[124px] shrink-0">
          <Link href="/" aria-label="AionOS home" className="block text-foreground">
            <Logo className="block w-full" hideSwitch />
          </Link>
          <LogoThemeSwitch />
        </div>

        <nav aria-label="Main" className="ml-auto hidden items-center gap-6 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={`/${item.href}`}
              className="text-[15px] font-semibold text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2.5 lg:ml-0">
          <ThemeToggle />
          <a href={site.links.github} className={buttonClass("outline", "sm", "hidden sm:inline-flex")}>
            <GithubIcon className="size-4" />
            GitHub
          </a>
          <Link href="/#waitlist" className={buttonClass("primary", "sm", "hidden sm:inline-flex")}>
            Join waitlist
          </Link>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              aria-label="Open menu"
              className="grid size-10 place-items-center rounded-full border border-border lg:hidden"
            >
              <Menu className="size-[18px]" strokeWidth={1.75} />
            </SheetTrigger>
            <SheetContent side="right" className="w-[86%] max-w-sm border-border bg-background p-6">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <Logo className="w-[120px] text-foreground" />
              <nav aria-label="Mobile" className="mt-6 flex flex-col">
                {nav.map((item) => (
                  <SheetClose
                    key={item.href}
                    render={<Link href={`/${item.href}`} />}
                    className="border-b border-border py-4 font-heading text-lg font-semibold"
                  >
                    {item.label}
                  </SheetClose>
                ))}
              </nav>
              <div className="mt-6 flex flex-col gap-3">
                <SheetClose render={<Link href="/#waitlist" />} className={buttonClass("primary", "lg", "w-full")}>
                  Join the waitlist
                </SheetClose>
                <a href={site.links.github} className={buttonClass("outline", "lg", "w-full")}>
                  <GithubIcon className="size-4" />
                  Follow the build on GitHub
                </a>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
