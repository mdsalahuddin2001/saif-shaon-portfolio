"use client";

import { useState } from "react";

import { nav } from "@/content/home";
import { cn } from "@/lib/utils";
import { Swap } from "./primitives";

export function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav className="bg-glass backdrop-blur-[5px]">
        <div className="mx-auto flex h-[52px] max-w-[1440px] items-center justify-between px-5 md:h-[58px] md:px-[30px] lg:px-[60px]">
          <a href="#hero" className="text-base/[1.3] font-medium tracking-[-0.01em] md:text-lg/[1.3] lg:text-xl/[1.3]">
            {nav.brand}
          </a>
          <ul className="hidden items-center gap-[18px] md:flex">
            {nav.links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="hover-swap block text-sm/[19.6px]">
                  <Swap offset="30px">{l.label}</Swap>
                </a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
            className="hover-swap text-sm/[19.6px] md:hidden"
          >
            <Swap offset="30px">{open ? "Close" : "Menu"}</Swap>
          </button>
        </div>
        <div
          id="mobile-menu"
          className={cn(
            "grid overflow-hidden px-5 transition-[grid-template-rows,opacity] duration-300 md:hidden",
            open ? "grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0",
          )}
        >
          <ul className="min-h-0">
            {nav.links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)} className="block border-t border-line py-4 text-base">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}
