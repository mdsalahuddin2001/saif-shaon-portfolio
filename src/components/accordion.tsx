"use client";

import { Plus } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useId, useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;

/** FAQ card that animates its answer open to its natural height. */
export function AccordionItem({ question, children }: { question: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className={cn("rounded-lg border bg-surface transition-colors duration-300", open ? "border-accent-line" : "border-line")}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between gap-4 px-3 py-5 text-left md:px-4"
      >
        <span>{question}</span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.35, ease }}
          className={cn(
            "flex size-8 shrink-0 items-center justify-center rounded-full border transition-colors duration-300",
            open ? "border-accent bg-accent text-white" : "border-line bg-surface-2",
          )}
        >
          <Plus className="size-4" />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={id}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease }}
            className="overflow-hidden"
          >
            <p className="px-3 pb-5 text-base text-muted md:px-4">{children}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
