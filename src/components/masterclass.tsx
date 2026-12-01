"use client";

import { Check, ChevronDown, Share2 } from "lucide-react";
import { motion } from "motion/react";
import { useId, useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";

/** Collapsed description with a fade and an animated "Read more" toggle (as on the reference page). */
export function ReadMore({ collapsedHeight = 420, children }: { collapsedHeight?: number; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div>
      <motion.div
        id={id}
        initial={false}
        animate={{ height: open ? "auto" : collapsedHeight }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden"
      >
        {children}
        <div
          aria-hidden
          className={cn(
            "pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-bg to-transparent transition-opacity duration-300",
            open && "opacity-0",
          )}
        />
      </motion.div>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className="mt-4 inline-flex items-center gap-1.5 text-base font-medium tracking-normal text-accent underline-offset-4 hover:underline"
      >
        {open ? "Show less" : "Read more"}
        <ChevronDown className={cn("size-4 transition-transform duration-300", open && "rotate-180")} />
      </button>
    </div>
  );
}

/** Native share sheet where available (phones); otherwise copies the page link. */
export function ShareButton({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);
  const share = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
      } catch {
        // dismissed
      }
      return;
    }
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button
      type="button"
      onClick={share}
      aria-label={copied ? "Link copied" : "Share this class"}
      className="flex size-11 items-center justify-center rounded-full border border-accent-line bg-accent-soft text-accent transition-colors hover:bg-accent hover:text-white"
    >
      {copied ? <Check className="size-5" /> : <Share2 className="size-5" />}
    </button>
  );
}
