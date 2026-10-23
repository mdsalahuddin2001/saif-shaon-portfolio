import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-[1440px] px-5 md:px-10", className)}>{children}</div>;
}

export function Section({ id, className, children }: { id?: string; className?: string; children: ReactNode }) {
  return (
    <section id={id} className={cn("py-16 lg:py-20", className)}>
      <Container>{children}</Container>
    </section>
  );
}

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline" | "invert" | "ghost";
  className?: string;
};

const buttonVariants = {
  primary: "border-accent bg-accent text-white hover:bg-white hover:text-accent dark:hover:border-white",
  outline: "border-fg bg-bg text-fg hover:bg-fg hover:text-bg",
  invert: "border-invert bg-invert text-invert-fg hover:border-accent hover:bg-accent hover:text-white",
  ghost: "border-line bg-surface-2 text-fg hover:border-line-strong",
};

/** Template button: 16px/500, 12×24 padding, 8px radius; primary flips to white/red on hover. */
export function Button({ href, children, variant = "primary", className }: ButtonProps) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      {...(external && { target: "_blank", rel: "noreferrer" })}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-lg border px-6 py-3 text-base/[1.4] font-medium tracking-normal whitespace-nowrap transition-colors duration-300",
        buttonVariants[variant],
        className,
      )}
    >
      {children}
    </a>
  );
}

/** Pre-heading tag above section titles. */
export function Pill({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-lg border border-accent-line bg-accent-soft px-3 py-2 text-base/[1.4] tracking-normal",
        className,
      )}
    >
      {children}
    </span>
  );
}

export const h1 = "text-[40px]/none tracking-[-0.06em] md:text-5xl/none lg:text-[64px]/none";
export const h2 = "text-4xl/none tracking-[-0.06em] md:text-[44px]/none lg:text-5xl/none";
export const h3 = "text-[28px]/[1.2] tracking-[-0.055em] md:text-[32px]/[1.2] lg:text-4xl/[1.2]";
export const h6 = "text-xl/[1.2] md:text-2xl/[1.2] lg:text-[28px]/[1.2]";

type HeadProps = {
  pill: string;
  title: string;
  /** Word in `title` to colour with the accent. */
  accent?: string;
  align?: "center" | "left";
  className?: string;
  children?: ReactNode;
};

export function SectionHead({ pill, title, accent, align = "center", className, children }: HeadProps) {
  const [before, after] = accent ? title.split(accent) : [title, undefined];
  return (
    <Reveal
      className={cn(
        "flex flex-col gap-4",
        align === "center" ? "mx-auto max-w-[560px] items-center text-center" : "max-w-[600px] items-start",
        className,
      )}
    >
      <Pill>{pill}</Pill>
      <h2 className={cn(h2, "text-balance")}>
        {before}
        {after !== undefined && <span className="text-accent">{accent}</span>}
        {after}
      </h2>
      {children}
    </Reveal>
  );
}

/** Wordmark: monogram + name. */
export function Logo({ name, showName = false, className }: { name: string; showName?: boolean; className?: string }) {
  const initials = name
    .split(" ")
    .map((w) => w[0])
    .join("");
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <span className="flex size-9 items-center justify-center rounded-full bg-fg font-display text-sm font-bold tracking-tight text-bg">
        {initials}
      </span>
      {showName && <span className="font-display text-[28px]/none font-medium tracking-[-0.06em]">{name}</span>}
    </span>
  );
}

const socialPaths: Record<string, string> = {
  YouTube:
    "M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z",
  Instagram:
    "M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 3.9 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2Zm0 4.6a5.2 5.2 0 1 0 0 10.4 5.2 5.2 0 0 0 0-10.4Zm0 8.5a3.3 3.3 0 1 1 0-6.6 3.3 3.3 0 0 1 0 6.6Zm5.4-9.9a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4Z",
  Facebook:
    "M24 12a12 12 0 1 0-13.9 11.9v-8.4h-3V12h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.4l-.5 3.5h-2.9v8.4A12 12 0 0 0 24 12Z",
};

export function SocialIcon({ label, className }: { label: string; className?: string }) {
  const d = socialPaths[label];
  if (!d) return null;
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={cn("size-6 shrink-0 fill-current", className)}>
      <path d={d} />
    </svg>
  );
}
