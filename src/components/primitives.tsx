import type { CSSProperties, ReactNode } from "react";

import { cn } from "@/lib/utils";
import { Reveal, SplitText } from "./reveal";
import { sprite } from "./sprite";

export function Sprite() {
  // Not display:none — gradients inside hidden SVGs do not paint in Chrome.
  return <div aria-hidden className="absolute size-0 overflow-hidden" dangerouslySetInnerHTML={{ __html: sprite }} />;
}

type IconProps = { id: string; className?: string; color?: string; stroke?: number; fill?: number; style?: CSSProperties };

/** Phosphor-style duotone icon from the sprite: colour, stroke width and fill opacity are CSS vars. */
export function Icon({ id, className, color = "currentColor", stroke = 1.5, fill = 0, style }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className={cn("shrink-0", className)}
      style={{ "--21h8s6": color, "--pgex8v": stroke, "--1m6trwb": fill, ...style } as CSSProperties}
    >
      <use href={`#${id}`} />
    </svg>
  );
}

/** Text that slides up and out while a blurred copy slides in, on hover of the closest `.hover-swap`. */
export function Swap({ children, offset }: { children: ReactNode; offset?: string }) {
  return (
    <span className="swap block" style={offset ? ({ "--swap": offset } as CSSProperties) : undefined}>
      <span className="swap-a">{children}</span>
      <span className="swap-b" aria-hidden>
        {children}
      </span>
    </span>
  );
}

type ButtonProps = { href: string; children: ReactNode; variant?: "primary" | "secondary"; className?: string };

export function Button({ href, children, variant = "primary", className }: ButtonProps) {
  return (
    <a
      href={href}
      className={cn(
        "hover-swap inline-flex items-center justify-center rounded-lg px-4 shadow-[inset_0_0_0_1px_var(--color-line)] py-3 text-sm/[22.4px] font-semibold text-fg md:text-base/[25.6px]",
        variant === "primary" ? "btn-primary" : "btn-secondary",
        className,
      )}
    >
      <Swap offset="calc(100% + 24px)">{children}</Swap>
    </a>
  );
}

export function Pill({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex h-10 items-center rounded-lg bg-glass px-4 shadow-[inset_0_0_0_1px_var(--color-line)] text-sm/[19.6px] text-muted",
        className,
      )}
    >
      {children}
    </span>
  );
}

export const h2 =
  "text-[32px]/[1.1] font-medium tracking-[-0.05em] md:text-[38px] lg:text-[44px]";
export const h3 = "text-base/[1.3] font-medium tracking-[-0.01em] md:text-lg/[1.3] lg:text-xl/[1.3]";
export const body = "text-sm/[1.4] text-muted md:text-[15px]/[1.4] lg:text-base/[1.4]";

type HeadProps = {
  pill: string;
  title: readonly string[];
  text: string;
  align?: "center" | "left";
  action?: ReactNode;
  textWidth?: string;
};

/** Section header: pill, split-reveal title, supporting copy and optional right-aligned CTA. */
export function SectionHead({ pill, title, text, align = "left", action, textWidth = "max-w-[360px]" }: HeadProps) {
  const center = align === "center";
  return (
    <div className={cn("flex gap-6", center ? "flex-col items-center text-center" : "flex-col md:flex-row md:items-end md:justify-between")}>
      <div className={cn("flex flex-col", center && "items-center")}>
        <Reveal>
          <Pill>{pill}</Pill>
        </Reveal>
        <SplitText lines={title} className={cn(h2, "mt-[15px]")} />
        <Reveal as="p" delay={0.15} className={cn(body, "mt-4", textWidth)}>
          {text}
        </Reveal>
      </div>
      {action && <Reveal delay={0.2}>{action}</Reveal>}
    </div>
  );
}

export function Section({ id, className, children }: { id?: string; className?: string; children: ReactNode }) {
  return (
    <section id={id} className={cn("px-5 py-10 md:px-[30px] md:py-20 lg:px-10 lg:py-[100px]", className)}>
      <div className="mx-auto max-w-[1320px]">{children}</div>
    </section>
  );
}
