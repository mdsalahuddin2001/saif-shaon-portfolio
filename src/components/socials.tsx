import type { CSSProperties } from "react";

import { Icon } from "@/components/primitives";
import { socials } from "@/content/home";
import { cn } from "@/lib/utils";

export function Socials({ className }: { className?: string }) {
  return (
    <ul className={cn("flex gap-6", className)}>
      {socials.map((s) => (
        <li key={s.label}>
          <a
            href={s.href}
            target="_blank"
            rel="noreferrer"
            aria-label={s.label}
            className="hover-swap flex size-8 items-center justify-center rounded-full bg-glass shadow-[inset_0_0_0_1px_var(--color-line)]"
          >
            <span className="swap block size-5" style={{ "--swap": "-100%" } as CSSProperties}>
              <Icon id={s.icon} color="#a8a8a8" fill={0.1} className="swap-a size-5" />
              <Icon id={s.icon} color="#fafafa" fill={0.1} className="swap-b size-5" />
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
