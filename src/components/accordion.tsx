"use client";

import { useId, useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";
import { Icon } from "./primitives";

type Props = { header: ReactNode; children: ReactNode; defaultOpen?: boolean };

/** Card that expands its body with a height transition; open state gets the blue border + rotated icon. */
export function AccordionItem({ header, children, defaultOpen = false }: Props) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  return (
    <div className={cn("surface rounded-[10px] transition-shadow duration-300", open && "shadow-[inset_0_0_0_1px_var(--color-blue)]")}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between gap-8 p-6 text-left md:gap-4"
      >
        <span className="min-w-0 flex-1">{header}</span>
        <span className="icon-gradient flex size-7 shrink-0 items-center justify-center rounded-full">
          <Icon
            id="i-plus"
            color="#000"
            stroke={2.5}
            className={cn("size-4 transition-transform duration-300", open && "rotate-45")}
          />
        </span>
      </button>
      <div
        id={id}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="px-6 pb-6">{children}</div>
        </div>
      </div>
    </div>
  );
}
