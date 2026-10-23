"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

import { bookCall, nav } from "@/content/home";
import { cn } from "@/lib/utils";
import { Button, Logo } from "./primitives";
import { ThemeToggle } from "./theme-toggle";

/** Floating bar: 900px wide over the hero, widens to the full container once the page scrolls. */
export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-5 py-4 md:px-10">
      <div
        className={cn(
          "mx-auto rounded-lg border border-line bg-bg/80 backdrop-blur-md transition-[max-width] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
          scrolled || open ? "max-w-[1360px]" : "max-w-[900px]",
        )}
      >
        <nav aria-label="Main" className="flex items-center justify-between gap-4 p-3">
          <Link href="/#top" aria-label={`${nav.brand} — home`} className="px-1">
            <Logo name={nav.brand} />
          </Link>
          <div className="flex items-center gap-1">
            <ul className="hidden items-center lg:flex">
              {nav.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="block rounded-full px-4 py-3 text-base font-medium transition-colors hover:text-accent">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <ThemeToggle />
            <Button href={bookCall.href} className="max-lg:hidden">
              {bookCall.label}
            </Button>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((o) => !o)}
              className="flex size-11 items-center justify-center lg:hidden"
            >
              {open ? <X className="size-6" /> : <Menu className="size-6" />}
            </button>
          </div>
        </nav>
        <div
          id="mobile-menu"
          className={cn("grid transition-[grid-template-rows] duration-500 lg:hidden", open ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}
        >
          <div className="min-h-0 overflow-hidden">
            <ul className="flex flex-col gap-1 border-t border-line p-3">
              {nav.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-3 text-lg hover:bg-surface-2">
                    {l.label}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <Button href={bookCall.href} className="w-full">
                  {bookCall.label}
                </Button>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </header>
  );
}
